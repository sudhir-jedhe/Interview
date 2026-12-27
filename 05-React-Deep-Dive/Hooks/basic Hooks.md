***basic Hooks.md***

React Hooks are functions that let you “hook into” React state and lifecycle features from function components. They simplify the logic and make it easier to manage state, side effects, context, and more within a component. Below is a list of commonly used React hooks with examples and scenarios for when to use them.

### **1. `useState`**

The `useState` hook lets you add state to your function components. It's used when you need to store a variable in the component that can change over time.

#### **When to use**

- Use `useState` when you need to track simple state values like numbers, strings, booleans, or arrays.

#### **Example**

```jsx
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
```

### **2. `useEffect`**

The `useEffect` hook lets you perform side effects in function components. It runs after every render by default, and you can control when it runs by passing dependency arrays.

#### **When to use**

- Use `useEffect` to handle side effects like fetching data, setting up subscriptions, or manually modifying the DOM.
- It’s also used for cleanup tasks (e.g., removing event listeners or canceling network requests).

#### **Example**

```jsx
import React, { useState, useEffect } from "react";

function FetchData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://api.example.com/data")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []); // Empty array ensures this effect runs only once when the component mounts

  if (!data) return <div>Loading...</div>;
  return <div>Data: {JSON.stringify(data)}</div>;
}

export default FetchData;
```

### **3. `useContext`**

The `useContext` hook allows you to access values from the nearest `Context` without having to pass props through every level of your component tree.

#### **When to use**

- Use `useContext` when you need to access global state or props at a deep level without passing them through every intermediate component.

#### **Example**

```jsx
import React, { useContext } from "react";

// Create a context
const ThemeContext = React.createContext("light");

function ThemedComponent() {
  const theme = useContext(ThemeContext);

  return <div>The current theme is {theme}</div>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <ThemedComponent />
    </ThemeContext.Provider>
  );
}

export default App;
```

### **4. `useReducer`**

The `useReducer` hook is usually preferable to `useState` when dealing with complex state logic involving multiple sub-values or when the next state depends on the previous one.

#### **When to use**

- Use `useReducer` when your state logic is complex or when you're managing multiple related state variables. It's especially useful for state management in larger applications.

#### **Example**

```jsx
import React, { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Increment</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
    </div>
  );
}

export default Counter;
```

### **5. `useRef`**

The `useRef` hook is used to create a mutable object that persists across renders. You can use it to access DOM elements directly or keep a mutable value that doesn't trigger re-renders.

#### **When to use**

- Use `useRef` for accessing DOM elements (e.g., focusing an input), storing a value that doesn't cause re-rendering, or keeping track of previous state values.

#### **Example**

```jsx
import React, { useState, useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

export default FocusInput;
```

### **6. `useMemo`**

The `useMemo` hook returns a memoized value. It only recomputes the memoized value when one of the dependencies changes.

#### **When to use**

- Use `useMemo` when you want to optimize expensive calculations and avoid unnecessary re-computation on every render.

#### **Example**

```jsx
import React, { useMemo } from "react";

function ExpensiveComputation({ a, b }) {
  const result = useMemo(() => {
    console.log("Computing...");
    return a + b;
  }, [a, b]);

  return <div>Result: {result}</div>;
}

export default ExpensiveComputation;
```

### **7. `useCallback`**

The `useCallback` hook returns a memoized version of a callback function that only changes if one of the dependencies has changed.

#### **When to use**

- Use `useCallback` to prevent unnecessary re-creation of functions that are passed as props to child components or used in effects.

#### **Example**

```jsx
import React, { useState, useCallback } from "react";

function ChildComponent({ onClick }) {
  console.log("Child render");
  return <button onClick={onClick}>Click Me</button>;
}

function ParentComponent() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // `increment` function will not be re-created unless dependencies change

  return (
    <div>
      <ChildComponent onClick={increment} />
      <p>Count: {count}</p>
    </div>
  );
}

export default ParentComponent;
```

### **8. `useLayoutEffect`**

The `useLayoutEffect` hook works similarly to `useEffect`, but it is fired synchronously after all DOM mutations. It’s used to read layout from the DOM and re-render synchronously.

#### **When to use**

- Use `useLayoutEffect` when you need to perform DOM mutations or measure layout before the browser has a chance to paint (e.g., measuring element dimensions or position).

#### **Example**

```jsx
import React, { useLayoutEffect, useRef } from "react";

function MeasureWidth() {
  const divRef = useRef(null);

  useLayoutEffect(() => {
    console.log("Width of div:", divRef.current.offsetWidth);
  }, []);

  return <div ref={divRef}>Hello, World!</div>;
}

export default MeasureWidth;
```

### **9. `useImperativeHandle`**

The `useImperativeHandle` hook customizes the instance value that is exposed when using `ref`. It is usually used in conjunction with `forwardRef`.

#### **When to use**

- Use `useImperativeHandle` to expose only specific methods to the parent component when using refs.

#### **Example**

```jsx
import React, { useState, useImperativeHandle, forwardRef } from "react";

const Child = forwardRef((props, ref) => {
  const [count, setCount] = useState(0);

  useImperativeHandle(ref, () => ({
    increment: () => setCount(count + 1),
  }));

  return <p>Count: {count}</p>;
});

function Parent() {
  const childRef = React.useRef();

  return (
    <div>
      <Child ref={childRef} />
      <button onClick={() => childRef.current.increment()}>
        Increment from Parent
      </button>
    </div>
  );
}

export default Parent;
```

### **Summary of When to Use React Hooks**

| **Hook**              | **When to Use**                                                 |
| --------------------- | --------------------------------------------------------------- |
| `useState`            | To manage simple component state.                               |
| `useEffect`           | To handle side effects (e.g., data fetching, timers).           |
| `useContext`          | To access values from a React context without prop drilling.    |
| `useReducer`          | For complex state management logic.                             |
| `useRef`              | For accessing DOM elements or persisting values across renders. |
| `useMemo`             | To optimize performance by memoizing expensive calculations.    |
| `useCallback`         | To memoize functions and avoid unnecessary re-renders.          |
| `useLayoutEffect`     | To read layout and modify DOM before the paint (synchronously). |
| `useImperativeHandle` | To customize the instance value exposed via `ref`.              |

By understanding and using the right hooks in the appropriate situations, you can create efficient and clean React components.

Sure! Below is an explanation of the additional React hooks you requested, along with examples of when and how to use them.

### **1. `useDeferredValue`**

The `useDeferredValue` hook is used to defer the re-rendering of a component when its state or props are changing frequently. It helps improve performance by delaying updates until the browser is idle.

#### **When to use**

- Use `useDeferredValue` when you have a value (like input or search) that updates frequently but does not need to update immediately in the UI. This is useful for improving performance during intensive rendering operations like typing in search bars or filtering large datasets.

#### **Example**

```jsx
import React, { useState, useDeferredValue } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <p>Deferred Value: {deferredQuery}</p>
    </div>
  );
}

export default Search;
```

In this example, the `deferredQuery` will only be updated once the UI rendering settles, improving performance when typing in the search box.

### **2. `useId`**

The `useId` hook generates a unique ID that can be used for accessibility or to ensure uniqueness of DOM element IDs. It avoids conflicts, especially when rendering components multiple times or on the server.

#### **When to use**

- Use `useId` when you need to generate a stable and unique ID for elements like form controls or components in your React app (especially in SSR scenarios).

#### **Example**

```jsx
import React, { useId } from "react";

function Form() {
  const id = useId();

  return (
    <form>
      <label htmlFor={`${id}-input`}>Name</label>
      <input id={`${id}-input`} type="text" />
    </form>
  );
}

export default Form;
```

Here, `useId` ensures that each instance of the `Form` component gets a unique ID for its input element.

### **3. `useInsertionEffect`**

The `useInsertionEffect` hook is used to perform DOM mutations before the DOM is painted. This is useful for inserting styles or making changes to the DOM that need to occur before any visual updates happen.

#### **When to use**

- Use `useInsertionEffect` when you need to modify or insert styles into the DOM before the render cycle is committed. This is especially helpful for libraries that dynamically inject styles (e.g., styled-components, CSS-in-JS).

#### **Example**

```jsx
import React, { useInsertionEffect } from "react";

function DynamicStyleComponent() {
  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = ".dynamic { color: red; }";
    document.head.appendChild(style);
  }, []);

  return <div className="dynamic">This will be red!</div>;
}

export default DynamicStyleComponent;
```

In this example, the `useInsertionEffect` hook inserts a `<style>` tag before the DOM is painted to ensure styles are applied immediately.

### **4. `useSyncExternalStore`**

The `useSyncExternalStore` hook is used for subscribing to an external store, such as a Redux store or any other external state management system. It guarantees that the component will always render with the latest state from the external store.

#### **When to use**

- Use `useSyncExternalStore` when integrating with an external store and need to synchronize the component with an external state, ensuring consistency and proper updates in concurrent rendering.

#### **Example**

```jsx
import React, { useSyncExternalStore } from "react";

// Mock external store
const store = {
  state: { count: 0 },
  listeners: [],
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  },
  getState() {
    return this.state;
  },
  setState(state) {
    this.state = state;
    this.listeners.forEach((listener) => listener());
  },
};

function Counter() {
  const state = useSyncExternalStore(store.subscribe, store.getState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => store.setState({ count: state.count + 1 })}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
```

In this example, `useSyncExternalStore` ensures that the component is always in sync with the external store’s state.

### **5. `useTransition`**

The `useTransition` hook is used to mark certain updates as non-urgent, allowing React to defer them if there are more urgent updates, like typing or clicking. It helps in making user interactions more responsive by rendering urgent updates immediately and deferring non-urgent ones.

#### **When to use**

- Use `useTransition` when you have UI elements that require expensive computations (like filtering or sorting large datasets), but you don’t want to block user interactions while those updates are being computed.

#### **Example**

```jsx
import React, { useState, useTransition } from "react";

function List() {
  const [items, setItems] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleFilter = (filter) => {
    startTransition(() => {
      const filteredItems = allItems.filter((item) => item.includes(filter));
      setItems(filteredItems);
    });
  };

  return (
    <div>
      <input type="text" onChange={(e) => handleFilter(e.target.value)} />
      {isPending ? <p>Loading...</p> : null}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

const allItems = ["Apple", "Banana", "Orange", "Mango", "Grape"];

export default List;
```

In this example, `useTransition` allows the filtering operation to be deferred and only updated once React is done with more urgent UI updates, such as typing in the search box.

### **Summary of New Hooks**

| **Hook**               | **When to Use**                                                                             | **Example**                                             |
| ---------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `useDeferredValue`     | To defer updates of frequently changing values (e.g., search input) to improve performance  | `useDeferredValue(query)`                               |
| `useId`                | To generate unique IDs for components, especially in SSR scenarios                          | `const id = useId()`                                    |
| `useInsertionEffect`   | To perform DOM mutations or inject styles before the paint                                  | `useInsertionEffect(() => {...})`                       |
| `useSyncExternalStore` | To subscribe to an external store (e.g., Redux or custom stores) and synchronize with state | `useSyncExternalStore(store.subscribe, store.getState)` |
| `useTransition`        | To defer non-urgent updates like rendering large lists or performing expensive calculations | `const [isPending, startTransition] = useTransition()`  |

These hooks provide advanced capabilities to handle asynchronous tasks, optimize performance, and manage external state in a React app, making it easier to build highly interactive and performant user interfaces.

This is a clean, well-structured reference covering both the classic React hooks and the React 18 concurrent/utility hooks. Before saving `basic Hooks.md` as your final master doc, here are a few subtle bugs and accuracy fixes worth catching—these are the exact details interviewers tend to notice:

---

### **1. Subtle Bugs in the Code Examples**

- **`useSyncExternalStore` loses `this` binding:**

```jsx
const state = useSyncExternalStore(store.subscribe, store.getState);

```

Passing `store.subscribe` and `store.getState` detached from `store` makes `this` `undefined` inside strict mode ES modules, throwing a `TypeError` when accessing `this.listeners` or `this.state`.

- **Fix:** Bind them (`store.subscribe.bind(store)`) or avoid `this` inside the methods by referencing `store` directly (or closing over module variables). Also add the optional 3rd `getServerSnapshot` argument if using SSR.

- **`useImperativeHandle` closes over stale `count`:**

```jsx
useImperativeHandle(ref, () => ({
  increment: () => setCount(count + 1), // Stale if parent calls increment() twice!
}));

```

- **Fix:** Use the functional updater `setCount((c) => c + 1)`.

- **`useCallback` example doesn't actually prevent `<ChildComponent>` from re-rendering:**
Without wrapping `ChildComponent` in `React.memo(ChildComponent)`, React still re-renders the child whenever `ParentComponent` re-renders—even when `onClick` has a stable reference. Worth adding a quick `React.memo` note so the example demonstrates the full optimization.
- **`useFetch` / `useEffect` example has no cleanup or error handling:**
For a basic intro example it's fine, though adding a one-line comment noting `AbortController` / `response.ok` for production shows senior awareness.

---

### **2. Small Nuances & Modern React (18/19) Updates**

- **`useId`:** Great for accessibility (`htmlFor`/`id`, `aria-describedby`), but **do not** use it for React list `key` props—keys should come from your data (like `crypto.randomUUID()` or backend IDs).
- **`useInsertionEffect`:** Runs *before* layout effects (so CSS-in-JS libraries can inject `<style>` tags before `useLayoutEffect` measures the DOM). Its cleanup should also remove the injected `<style>` node if the component unmounts.
- **Effect Execution Order (great interview bonus):**
`useInsertionEffect` → DOM mutations → `useLayoutEffect` (sync, before paint) → browser paint → `useEffect` (async, after paint).
- **React 19 Hooks (optional section to append):**
Consider adding a brief note on `useActionState`, `useOptimistic`, `useFormStatus`, and `use()` if you want the reference fully up to date for React 19 interviews.

Here are the three corrected, drop-in code snippets for **`basic Hooks.md`**, fixing the `this` binding loss in `useSyncExternalStore`, the stale closure in `useImperativeHandle`, and the missing `React.memo` wrapper in the `useCallback` example.

---

### 1. `useSyncExternalStore` (Fixes Lost `this` Binding + Adds SSR Snapshot)

Referencing `store` directly (or using a closure) prevents `this` from becoming `undefined` when `store.subscribe` and `store.getState` are passed as detached callbacks, and passing the optional 3rd `getServerSnapshot` argument keeps it SSR-safe.

```jsx
import React, { useSyncExternalStore } from "react";

// External store using closures / direct reference (no fragile `this` binding)
const initialServerState = { count: 0 };

const store = {
  state: initialServerState,
  listeners: new Set(),

  subscribe(listener) {
    store.listeners.add(listener);
    return () => {
      store.listeners.delete(listener);
    };
  },

  getSnapshot() {
    return store.state;
  },

  getServerSnapshot() {
    return initialServerState;
  },

  setState(updater) {
    store.state =
      typeof updater === "function" ? updater(store.state) : updater;
    store.listeners.forEach((listener) => listener());
  },
};

function Counter() {
  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  );

  return (
    <div>
      <p>Count: {state.count}</p>
      <button
        type="button"
        onClick={() => store.setState((prev) => ({ count: prev.count + 1 }))}
      >
        Increment
      </button>
    </div>
  );
}

export default Counter;

```

---

### 2. `useImperativeHandle` (Fixes Stale Closure on Consecutive Calls)

Using a functional updater (`setCount((prev) => prev + 1)`) ensures that even if the parent calls `childRef.current.increment()` twice in the same tick, both increments apply cleanly instead of reading a stale `count`.

```jsx
import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";

const Child = forwardRef(function Child(_props, ref) {
  const [count, setCount] = useState(0);

  useImperativeHandle(
    ref,
    () => ({
      increment: () => setCount((prev) => prev + 1),
      reset: () => setCount(0),
    }),
    [] // Safe empty deps because both handlers use functional/static updates
  );

  return <p>Count: {count}</p>;
});

function Parent() {
  const childRef = useRef(null);

  return (
    <div>
      <Child ref={childRef} />
      <button
        type="button"
        onClick={() => childRef.current?.increment()}
      >
        Increment from Parent
      </button>
      <button
        type="button"
        onClick={() => childRef.current?.reset()}
      >
        Reset from Parent
      </button>
    </div>
  );
}

export default Parent;

```

---

### 3. `useCallback` + `React.memo` (Actually Prevents Child Re-renders)

`useCallback` alone only keeps the function reference stable—wrapping `ChildComponent` in `React.memo` is what allows React to skip re-rendering the child when `ParentComponent`'s `count` updates.

```jsx
import React, { memo, useCallback, useState } from "react";

const ChildComponent = memo(function ChildComponent({ onClick }) {
  console.log("Child render"); // Logs only on mount, not when `count` changes
  return (
    <button type="button" onClick={onClick}>
      Click Me
    </button>
  );
});

function ParentComponent() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // Stable reference across every render

  return (
    <div>
      <ChildComponent onClick={increment} />
      <p>Count: {count}</p>
    </div>
  );
}

export default ParentComponent;

```

Here is a concise, drop-in **React 19 Hooks** section formatted to match **`basic Hooks.md`**. It covers `useActionState`, `useOptimistic`, `useFormStatus`, and the `use()` API with practical examples and a quick-reference summary table.

---

```markdown
## **React 19 Hooks & APIs**

React 19 introduces hooks tailored for **async form actions**, **optimistic UI updates**, and **reading promises/context conditionally**.

### **1. `useActionState`**

Manages state, error/result values, and pending status for an async form or action. (Replaced the earlier canary `useFormState`.)

#### **When to use**

- Use `useActionState` for form submissions or mutations where you want React to track `isPending`, return the latest result/error state, and integrate cleanly with `<form action={...}>`.

#### **Example**

```jsx
import React, { useActionState } from "react";

async function updateName(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  if (!name) return { error: "Name is required.", name: prevState.name };

  await new Promise((r) => setTimeout(r, 400)); // simulated API call
  return { error: null, name };
}

function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateName, {
    error: null,
    name: "Sudhir",
  });

  return (
    <form action={formAction}>
      <input name="name" defaultValue={state.name} />
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      <p>Current name: {state.name}</p>
    </form>
  );
}

export default ProfileForm;

```

### **2. `useOptimistic`**

Shows a temporary, optimistic UI value while an async action is in flight, then automatically settles to the real state once the action completes (or reverts if it fails).

#### **When to use**

- Use `useOptimistic` for likes, toggles, comments, or todo updates where waiting for the server makes the UI feel sluggish.

#### **Example**

```jsx
import React, { useOptimistic, useState } from "react";

function LikeButton({ initialLiked, saveLike }) {
  const [liked, setLiked] = useState(initialLiked);
  const [optimisticLiked, setOptimisticLiked] = useOptimistic(liked);

  async function handleToggle() {
    const next = !liked;
    setOptimisticLiked(next); // Instant UI feedback

    try {
      await saveLike(next);
      setLiked(next);
    } catch {
      // React automatically reverts optimisticLiked back to `liked`
    }
  }

  return (
    <form action={handleToggle}>
      <button type="submit">
        {optimisticLiked ? "Liked ❤️" : "Like 🤍"}
      </button>
    </form>
  );
}

export default LikeButton;

```

### **3. `useFormStatus` (from `react-dom`)**

Reads the pending status and submitted data of the **parent** `<form>` without prop drilling.

#### **When to use**

- Use `useFormStatus` inside reusable submit button or form-field components rendered *inside* a `<form>`.

> **Gotcha:** `useFormStatus` only reports status for a **parent** `<form>`—it will always return `{ pending: false }` if called in the same component that renders the `<form>`.

#### **Example**

```jsx
import React from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

function ContactForm({ submitAction }) {
  return (
    <form action={submitAction}>
      <input name="email" type="email" required />
      <SubmitButton/>
    </form>
  );
}

export default ContactForm;

```

### **4. `use()` (React 19 API)**

Reads the value of a **Promise** (integrating with `<Suspense>`) or a **Context**. Unlike traditional hooks, `use()` **can be called inside conditionals (`if`) and loops**.

#### **When to use**

- Use `use(promise)` to unwrap async data inside a `<Suspense>` boundary.
- Use `use(Context)` when you only need a context value conditionally.

#### **Example**

```jsx
import React, { Suspense, use } from "react";

function UserGreeting({ userPromise }) {
  // Suspends until userPromise resolves
  const user = use(userPromise);
  return <h3>Hello, {user.name}</h3>;
}

function Dashboard({ userPromise, showGreeting }) {
  return (
    <div>
      {showGreeting && (
        <Suspense fallback={<p>Loading user...</p>}>
          <UserGreeting userPromise="{userPromise}"/>
        </Suspense>
      )}
    </div>
  );
}

export default Dashboard;

```

### **Summary of React 19 Hooks & APIs**

| **Hook / API**   | **Package** | **When to Use**                                                               | **Key Gotcha / Detail**                                       |
| ---------------- | ----------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `useActionState` | `react`     | Managing form/action state, validation errors, and `isPending`                | Pass the returned `formAction` to `<form action={...}>`       |
| `useOptimistic`  | `react`     | Instant optimistic UI updates during an async action                          | Automatically reconciles/reverts when the transition finishes |
| `useFormStatus`  | `react-dom` | Reading parent `<form>` submission status in reusable child components        | Must be called in a child *inside* the `<form>`               |
| `use()`          | `react`     | Reading a Promise (with `<Suspense>`) or Context, including inside `if`/loops | Technically an API, not a Hook—exempt from top-level rule     |

```

<ElicitationsGroup message="To keep sharpening basic Hooks.md:">
  <Elicitation label="Add the effect execution order diagram" query="Write a concise markdown section explaining the exact execution order of useInsertionEffect, useLayoutEffect, browser paint, and useEffect with a clear timeline."/>
  <Elicitation label="Add AbortController upgrade to FetchData example" query="Provide a drop-in upgraded version of the FetchData useEffect example from basic Hooks.md using AbortController, response.ok, and error/loading states."/>
</ElicitationsGroup>

<FollowUp label="📝⚡ Want a quick 4-question quiz on React 19's useActionState, useOptimistic, useFormStatus, and use()?" query="Quiz me with 4 questions covering React 19's useActionState, useOptimistic, the parent-form rule of useFormStatus, and how use() differs from standard Hooks." query_intent="CANVAS_QUIZ"/>

```
