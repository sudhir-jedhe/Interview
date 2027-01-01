# How do you keep a filtered list in sync? (_Derive it, don't store it_)

**Title:** 5 Senior-Level React Interview Patterns Explained (With Code Examples)

The infographic covers five common React interview questions and contrasts naive, bug-prone approaches with clean, idiomatic React patterns.

---

### 1. How do you keep a filtered list in sync? (_Derive it, don't store it_)

- **The Trap:** Storing both `todos` and `filteredTodos` in separate `useState` hooks and trying to synchronize them with `useEffect`. This causes extra render passes and bugs whenever one state updates without the other.
- **The Senior Pattern:** Compute the filtered array directly during render from your source of truth (`todos` + `filter`). If the list is large, wrap the calculation in `useMemo`.

```js
function TodoList({ todos, filter }) {
  // ✅ Derived directly during render — always in sync, zero extra renders
  const visibleTodos = todos.filter((todo) =>
    filter === "completed" ? todo.completed : true,
  );

  return (
    <ul>
      {visibleTodos.map((t) => (
        <li key={t.id}>{t.text}</li>
      ))}
    </ul>
  );
}
```

---

### 2. How do you reset a comment box per user? (_Reset with a key_)

- **The Trap:** Writing a `useEffect(() => { setDraft(''); }, [userId])` inside the comment component to clear out the text input whenever `userId` changes. This runs _after_ rendering stale state first and quickly becomes messy when there are multiple nested inputs.
- **The Senior Pattern:** Pass `key={userId}` to the component. When the `key` changes, React unmounts the old instance and mounts a brand-new one with fresh initial state automatically.

```js
// ✅ Changing key={userId} resets all internal state inside CommentBox cleanly
function ProfilePage({ userId }) {
  return <CommentBox key={userId} recipientId={userId} />;
}
```

---

### 3. How do you stop stale API responses winning? (_Ignore stale responses_)

- **The Trap:** A user types `"re"`, then `"react"`. If the slower `"re"` network request finishes _after_ `"react"`, it overwrites the newer search results (a race condition).
- **The Senior Pattern:** Use a boolean `ignore` flag inside your `useEffect` cleanup function (or pass an `AbortController` signal to `fetch`) so outdated requests are discarded if the query has already changed.

```js
useEffect(() => {
  let ignore = false;

  async function fetchResults() {
    const data = await searchAPI(query);
    if (!ignore) {
      setResults(data);
    }
  }

  fetchResults();
  return () => {
    ignore = true; // ✅ Marks this request stale if query changes before it finishes
  };
}, [query]);
```

---

### 4. Typing makes a big list lag. What do you do? (_Let the list lag, not the input_)

- **The Trap:** Updating a controlled `<input>` and re-rendering a heavy list of 10,000 items in the exact same synchronous render pass, making every keystroke feel sluggish.
- **The Senior Pattern:** Keep the input responsive with immediate state, pass the query through `useDeferredValue`, and wrap the heavy list in `React.memo` so React prioritizes typing and updates the list in the background.

```js
import { useState, useDeferredValue, memo } from "react";

const SlowList = memo(function SlowList({ query }) {
  // Heavy rendering logic...
});

function SearchPage() {
  const [text, setText] = useState("");
  const deferredQuery = useDeferredValue(text); // ✅ Lags behind urgent typing

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <SlowList query={deferredQuery} />
    </>
  );
}
```

---

### 5. Why does a `memo` component still re-render? (_Pass stable props_)

- **The Trap:** Wrapping a child component in `React.memo`, but passing inline objects (`style={{ color: 'red' }}`), inline arrays, or unmemoized functions (`onClick={() => ...}`) from the parent. Because React compares props with `Object.is`, a brand-new reference on every parent render breaks memoization.
- **The Senior Pattern:** Pass primitive values (`name`, `age`) whenever possible, or stabilize object/function references with `useMemo` and `useCallback` so `memo` can actually skip re-rendering.

```js
// ✅ Primitives (name, age) compare equal by value, allowing React.memo to skip renders
const UserBadge = memo(function UserBadge({ name, age }) {
  return (
    <span>
      {name} ({age})
    </span>
  );
});

function Parent({ user, count }) {
  return <UserBadge name={user.name} age={user.age} />;
}
```

![alt text](image-5.png)
