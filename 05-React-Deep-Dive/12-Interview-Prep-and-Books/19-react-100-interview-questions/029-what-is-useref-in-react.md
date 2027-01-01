# Question 29: What is useRef in React?

### Question 29: What is `useRef` in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `useRef(initialValue)` returns a mutable `{ current: initialValue }` container that persists across renders without triggering a re-render when `.current` is mutated.
- **Detailed Explanation:**
- **DOM References:** Attach `ref={myRef}` to a JSX element to call imperative browser APIs (`.focus()`, `.scrollIntoView()`, `.getBoundingClientRect()`).
- **Mutable Instance Storage:** Store timer IDs, previous values, or WebSocket instances that survive re-renders without affecting JSX output.

- **Example:**

```js
import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}
```

- **Use Refs as an Escape Hatch:** Do not read or write `ref.current` during rendering, and use `useState` instead if changing the value must update the screen.

---
