# Question 10: What is state in React?

### Question 10: What is state in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** State is component-scoped memory that React preserves across re-renders and uses to trigger UI updates whenever the state changes.
- **Detailed Explanation:**
- **Persistent Across Renders:** Regular local variables reset on every function invocation; state persists in React's internal fiber slot.
- **Isolated Per Instance:** Rendering `<Counter/>` twice gives each instance its own independent state.
- **Immutable Updates:** Always update state through its setter rather than mutating objects or arrays in place.

- **Example:**

```js
function SearchInput() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}
```

- **Common Mistake:** Do not duplicate values in state if they can be computed directly from existing props and state during render.

---
