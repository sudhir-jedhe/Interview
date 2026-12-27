***useCallback.md***

**`useCallback`** is a built-in React Hook that **caches (memoizes) a function definition** between component re-renders.

It prevents React from recreating a new function instance on every single render unless one of its specified dependencies changes.

---

## 1. Syntax

```tsx
const cachedFn = useCallback(fn, dependencies);

```

* **`fn`**: The function you want to cache across renders.
* **`dependencies`**: An array of reactive values (props, state, or variables declared inside the component body) that `fn` references.
* **Returns**: The exact same function instance on subsequent renders until a value in `dependencies` changes.

---

## 2. The Problem `useCallback` Solves

In JavaScript, functions are objects. Every time a component renders, all functions defined inside its body are **re-created with new memory references**:

```tsx
function Parent() {
  // ❌ A NEW handleSave function object is created on EVERY render!
  const handleSave = () => {
    console.log('Saved');
  };

  // Because handleSave has a new memory reference each render,
  // MemoizedChild will re-render EVERY single time, ruining React.memo!
  return <MemoizedChild onSave={handleSave} />;
}

```

By wrapping `handleSave` in `useCallback`, you ensure the function keeps the **exact same memory reference** across renders.

---

## 3. Primary Use Cases

### Case 1: Passing callbacks to optimized child components (`React.memo`)

If you pass an inline callback to a child component wrapped in `React.memo`, the child will re-render anyway unless the callback reference stays stable.

```tsx
import React, { useState, useCallback } from 'react';

// Child wrapped in React.memo
const FastButton = React.memo(({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => {
  console.log(`[Rendered Child]: ${children}`);
  return <button onClick={onClick}>{children}</button>;
});

export function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // ✅ Memoized callback: Keeps stable reference unless `count` changes
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // Empty deps because functional update (prev => prev + 1) is used!

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type here..." />
      <p>Count: {count}</p>
      
      {/* FastButton will NOT re-render when typing in the input! */}
      <FastButton onClick={handleIncrement}>Increment</FastButton>
    </div>
  );
}

```

---

### Case 2: Preventing custom hooks or `useEffect` loops

When a function is listed as a dependency in `useEffect` (or custom hooks), missing `useCallback` triggers infinite re-render loops or unnecessary effect execution:

```tsx
import { useState, useEffect, useCallback } from 'react';

export function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);

  // ✅ Memoized fetcher function
  const fetchUser = useCallback(async () => {
    const res = await fetch(`/api/users/${userId}`);
    const data = await res.json();
    setUser(data);
  }, [userId]); // Only updates if userId changes

  useEffect(() => {
    fetchUser();
  }, [fetchUser]); // Safe dependency!

  return <div>{user ? JSON.stringify(user) : 'Loading...'}</div>;
}

```

---

## 4. `useCallback` vs `useMemo`

| Hook                             | What it caches               | Typical usage                                                                        |
| -------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------ |
| **`useCallback(fn, deps)`**      | **Function instance itself** | Passing callbacks to memoized children or effect dependencies.                       |
| **`useMemo(() => value, deps)`** | **Result of a calculation**  | Expensive calculations (filtering large lists, sorting) or memoizing context values. |

> `useCallback(fn, deps)` is identical to `useMemo(() => fn, deps)`.

---

## 5. Common Pitfall: Overusing `useCallback`

**Do NOT wrap every function in `useCallback`.**

1. `useCallback` itself has performance cost—React must allocate memory for the dependency array and compare values on every render.
2. If the receiving component is **not** wrapped in `React.memo` or used in a `useEffect` dependency array, `useCallback` provides **zero performance benefit**.

### Rule of Thumb

* **Use `useCallback` if:**
* The function is passed as a prop to a component wrapped in `React.memo`.
* The function is a dependency of `useEffect`, `useMemo`, or another hook.
* You are writing a custom hook that returns functions to consumer components.

* **Skip `useCallback` for:**
* Standard event handlers on raw DOM elements (e.g., `<button onClick={() => ...}>`).

Show a detailed example of using React.memo and useCallback together to prevent child component re-renders.

Here is a complete, hands-on example showing how **`React.memo`** and **`useCallback`** work together to prevent unnecessary child component re-renders.

---

## The Scenario

We have a parent component managing two independent pieces of state:

1. **`count`**: A counter state.
2. **`text`**: A text input state.

Inside the parent, we render two child components:

* `<ExpensiveList/>`: A component wrapped in `React.memo` that receives an item array and an `onDeleteItem` callback.
* `<CountDisplay/>`: A simple component showing the current count.

---

## 1. Complete Example Code

```tsx
import React, { useState, useCallback } from 'react';

// ==========================================
// 1. Child Component Wrapped in React.memo
// ==========================================
interface ExpensiveListProps {
  items: string[];
  onDeleteItem: (index: number) => void;
}

// React.memo performs a shallow comparison of incoming props (items and onDeleteItem).
// If props haven't changed reference, React skips rendering this child!
const ExpensiveList = React.memo(function ExpensiveList({
  items,
  onDeleteItem,
}: ExpensiveListProps) {
  console.log('🔴 [RED LIGHT] <ExpensiveList /> RERENDERED!');

  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '16px', borderRadius: '8px' }}>
      <h3>Task List ({items.length})</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index} style={{ marginBottom: '8px' }}>
            {item}{' '}
            <button
              onClick={() => onDeleteItem(index)}
              style={{ color: '#ef4444', cursor: 'pointer' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});

// ==========================================
// 2. Parent Component
// ==========================================
export function ParentApp() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [items, setItems] = useState(['Task 1', 'Task 2', 'Task 3']);

  console.log('🟢 [GREEN LIGHT] <ParentApp /> RERENDERED');

  // -------------------------------------------------------------
  // KEY STEP: useCallback keeps the onDeleteItem memory reference
  // STABLE across ParentApp re-renders!
  // -------------------------------------------------------------
  const handleDeleteItem = useCallback((indexToDelete: number) => {
    setItems((prevItems) => prevItems.filter((_, index) => index !== indexToDelete));
  }, []); // Empty dependencies because we use functional state updates (prevItems => ...)

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems((prev) => [...prev, text]);
    setText('');
  };

  return (
    <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Performance Optimization Demo</h2>

      {/* Unrelated State: Updating count re-renders ParentApp */}
      <div style={{ marginBottom: '20px', background: '#f8fafc', padding: '12px' }}>
        <p>Unrelated Counter: <strong>{count}</strong></p>
        <button onClick={() => setCount((c) => c + 1)}>Increment Counter</button>
      </div>

      {/* Form to add items */}
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="New task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Memoized Child Component */}
      <ExpensiveList items={items} onDeleteItem={handleDeleteItem} />
    </div>
  );
}

export default ParentApp;

```

---

## 2. Why Both Are Required (The Mechanics)

If you use `React.memo` without `useCallback`—or `useCallback` without `React.memo`—the performance optimization breaks down:

### ❌ What happens without `useCallback`?

If `handleDeleteItem` is written as a standard inline function:

```tsx
const handleDeleteItem = (indexToDelete: number) => {
  setItems((prev) => prev.filter((_, i) => i !== indexToDelete));
};

```

When you click **"Increment Counter"**, `ParentApp` re-renders. A brand new `handleDeleteItem` function is instantiated in memory. Even though `<ExpensiveList/>` is wrapped in `React.memo`, it sees that `newOnDeleteItem !== oldOnDeleteItem` (reference comparison fails) and **re-renders unnecessarily**.

---

### ❌ What happens without `React.memo`?

If `<ExpensiveList/>` is NOT wrapped in `React.memo`, then even if `handleDeleteItem` maintains a 100% stable reference via `useCallback`, React's default behavior is to re-render all child components when a parent re-renders.

---

### ✅ What happens when paired together?

```
Parent Re-renders (Count changed)
       │
       ├── 1. items reference unchanged? ──► YES
       │
       ├── 2. handleDeleteItem reference unchanged (useCallback)? ──► YES
       │
       └── 3. React.memo shallow comparison checks props ──► SKIPS ExpensiveList render!

```

---

## 3. Console Log Output Comparison

Try running the application and observe the browser console logs:

| Action                        | Without `useCallback`                                      | With `React.memo` + `useCallback`                                                                 |
| ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Click "Increment Counter"** | 🟢 `<ParentApp/>` RERENDERED🔴 `<ExpensiveList/>` RERENDERED | 🟢 `<ParentApp/>` RERENDERED*(ExpensiveList skipped!)*                                             |
| **Type in text input**        | 🟢 `<ParentApp/>` RERENDERED🔴 `<ExpensiveList/>` RERENDERED | 🟢 `<ParentApp/>` RERENDERED*(ExpensiveList skipped!)*                                             |
| **Add or Delete a Task**      | 🟢 `<ParentApp/>` RERENDERED🔴 `<ExpensiveList/>` RERENDERED | 🟢 `<ParentApp/>` RERENDERED🔴 `<ExpensiveList/>` RERENDERED *(Expected, because `items` changed!)* |

---

## Key Rules for `useCallback` + `React.memo`

1. **Use Functional State Updates:** Notice how `setItems((prevItems) => ...)` was used inside `useCallback`. This allowed us to leave the dependency array empty `[]` because we don't reference the `items` state variable directly inside the callback body.
2. **Don't Prematurely Memoize Small Components:** For small components rendering a few HTML tags (like basic buttons), the shallow comparison overhead of `React.memo` can actually cost more CPU cycles than letting React do a lightweight re-render. Reserve this pattern for medium-to-large components or long lists.

This `useCallback.md` guide is thorough and accurate—especially pairing `React.memo` with `useCallback`, using functional state updaters to keep dependency arrays empty, and contrasting `useCallback` with `useMemo`.

Since you're maintaining this for a modern React 18/19 repository, here are three small senior-level refinements worth noting:

---

### **1. Three Subtle Details in the Example**

* **`key={index}` in `ExpensiveList`:** In a list that supports deletion (`handleDeleteItem`), using array `index` as the `key` can cause subtle state/DOM bugs (if list items ever hold local state or inputs). Switching to a stable item `id` (e.g., `{ id: string; text: string }`) keeps the example aligned with production best practices.
* **`AbortController` note in `Case 2` (`UserProfile`):** The `useCallback` + `useEffect` fetch pattern cleanly prevents infinite loops, though adding a brief comment noting that real fetches should also pass an `AbortController` `signal` (or handle race conditions when `userId` changes rapidly) matches the standard you set in `useFetch` and `purpose of useState Use Effect.md`.
* **React Compiler note (React 19):** If a project enables the React Compiler (`babel-plugin-react-compiler`), the compiler automatically memoizes callbacks and components—so manual `useCallback` + `React.memo` is mainly needed when the compiler isn't enabled or inside published libraries like `react-use-kit` that can't assume consumer build configs.

---

### **2. Quick Connection to `react-use-kit`**

In `react-use-kit`, `useCallback` with empty `[]` dependencies (powered by functional updaters or `latestRef` patterns) is exactly how hooks like `useMap`, `useList`, `useSet`, `useCounter`, and `useAsyncAction` keep returned action references stable across consumer re-renders.

Here is the updated **`ExpensiveList` + `ParentApp`** example for **`useCallback.md`**, refactored to use stable item IDs (`crypto.randomUUID()`) instead of array index keys, along with a concise **React 19 Compiler** note.

---

```tsx
import React, { useState, useCallback } from 'react';

interface TaskItem {
  id: string;
  label: string;
}

// ==========================================
// 1. Child Component Wrapped in React.memo
// ==========================================
interface ExpensiveListProps {
  items: TaskItem[];
  onDeleteItem: (id: string) => void;
}

// React.memo performs a shallow comparison of incoming props (items and onDeleteItem).
// If prop references haven't changed, React skips re-rendering this child.
const ExpensiveList = React.memo(function ExpensiveList({
  items,
  onDeleteItem,
}: ExpensiveListProps) {
  console.log('🔴 [RED LIGHT] <ExpensiveList /> RERENDERED!');

  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '16px', borderRadius: '8px' }}>
      <h3>Task List ({items.length})</h3>
      <ul>
        {items.map((item) => (
          // ✅ Stable ID key instead of array index prevents DOM/state mix-ups on delete
          <li key={item.id} style={{ marginBottom: '8px' }}>
            {item.label}{' '}
            <button
              type="button"
              onClick={() => onDeleteItem(item.id)}
              style={{ color: '#ef4444', cursor: 'pointer' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});

// ==========================================
// 2. Parent Component
// ==========================================
const INITIAL_TASKS: TaskItem[] = [
  { id: 'task-1', label: 'Task 1' },
  { id: 'task-2', label: 'Task 2' },
  { id: 'task-3', label: 'Task 3' },
];

export function ParentApp() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [items, setItems] = useState<TaskItem[]>(INITIAL_TASKS);

  console.log('🟢 [GREEN LIGHT] <ParentApp /> RERENDERED');

  // Keeps the onDeleteItem reference stable across ParentApp re-renders.
  // Empty deps work because we use the functional state updater (prevItems => ...).
  const handleDeleteItem = useCallback((idToDelete: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== idToDelete));
  }, []);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    setItems((prev) => [...prev, { id, label: trimmed }]);
    setText('');
  };

  return (
    <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Performance Optimization Demo</h2>

      {/* Unrelated State: Updating count re-renders ParentApp, not ExpensiveList */}
      <div style={{ marginBottom: '20px', background: '#f8fafc', padding: '12px' }}>
        <p>
          Unrelated Counter: <strong>{count}</strong>
        </p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Increment Counter
        </button>
      </div>

      {/* Form to add items */}
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="New task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Memoized Child Component */}
      <ExpensiveList items={items} onDeleteItem={handleDeleteItem} />
    </div>
  );
}

export default ParentApp;

```

---

### **Note: React 19 Compiler**

If your app enables the **React Compiler** (`babel-plugin-react-compiler`), it automatically memoizes components and callback references during the build step—meaning you usually don't need to manually wrap every `ExpensiveList` in `React.memo` or every `handleDeleteItem` in `useCallback`.

Manual `useCallback` and `React.memo` remain valuable when:

* You're working in a codebase that doesn't have the React Compiler enabled.
* You're authoring a **published hook library** like `react-use-kit`, where you can't assume consumers run the compiler and want stable action references out of the box.

Here is the updated **`ExpensiveList` + `ParentApp`** example for **`useCallback.md`**, refactored to use stable item IDs (`crypto.randomUUID()`) instead of array index keys, along with a concise **React 19 Compiler** note.

---

```tsx
import React, { useState, useCallback } from 'react';

interface TaskItem {
  id: string;
  label: string;
}

// ==========================================
// 1. Child Component Wrapped in React.memo
// ==========================================
interface ExpensiveListProps {
  items: TaskItem[];
  onDeleteItem: (id: string) => void;
}

// React.memo performs a shallow comparison of incoming props (items and onDeleteItem).
// If prop references haven't changed, React skips re-rendering this child.
const ExpensiveList = React.memo(function ExpensiveList({
  items,
  onDeleteItem,
}: ExpensiveListProps) {
  console.log('🔴 [RED LIGHT] <ExpensiveList /> RERENDERED!');

  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '16px', borderRadius: '8px' }}>
      <h3>Task List ({items.length})</h3>
      <ul>
        {items.map((item) => (
          // ✅ Stable ID key instead of array index prevents DOM/state mix-ups on delete
          <li key={item.id} style={{ marginBottom: '8px' }}>
            {item.label}{' '}
            <button
              type="button"
              onClick={() => onDeleteItem(item.id)}
              style={{ color: '#ef4444', cursor: 'pointer' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});

// ==========================================
// 2. Parent Component
// ==========================================
const INITIAL_TASKS: TaskItem[] = [
  { id: 'task-1', label: 'Task 1' },
  { id: 'task-2', label: 'Task 2' },
  { id: 'task-3', label: 'Task 3' },
];

export function ParentApp() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [items, setItems] = useState<TaskItem[]>(INITIAL_TASKS);

  console.log('🟢 [GREEN LIGHT] <ParentApp /> RERENDERED');

  // Keeps the onDeleteItem reference stable across ParentApp re-renders.
  // Empty deps work because we use the functional state updater (prevItems => ...).
  const handleDeleteItem = useCallback((idToDelete: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== idToDelete));
  }, []);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    setItems((prev) => [...prev, { id, label: trimmed }]);
    setText('');
  };

  return (
    <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Performance Optimization Demo</h2>

      {/* Unrelated State: Updating count re-renders ParentApp, not ExpensiveList */}
      <div style={{ marginBottom: '20px', background: '#f8fafc', padding: '12px' }}>
        <p>
          Unrelated Counter: <strong>{count}</strong>
        </p>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Increment Counter
        </button>
      </div>

      {/* Form to add items */}
      <form onSubmit={handleAddItem} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="New task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Memoized Child Component */}
      <ExpensiveList items={items} onDeleteItem={handleDeleteItem} />
    </div>
  );
}

export default ParentApp;

```

---

### **Note: React 19 Compiler**

If your app enables the **React Compiler** (`babel-plugin-react-compiler`), it automatically memoizes components and callback references during the build step—meaning you usually don't need to manually wrap every `ExpensiveList` in `React.memo` or every `handleDeleteItem` in `useCallback`.

Manual `useCallback` and `React.memo` remain valuable when:

* You're working in a codebase that doesn't have the React Compiler enabled.
* You're authoring a **published hook library** like `react-use-kit`, where you can't assume consumers run the compiler and want stable action references out of the box.
