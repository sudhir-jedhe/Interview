# Question 51: Why can defining a component inside another component accidentally reset stat

### Question 51: Why can defining a component inside another component accidentally reset state?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Defining a child component inside a parent component creates a brand-new function reference (`Child !== prevChild`) on every parent render, causing React to see a different component type and unmount/remount the entire child subtree (wiping state and DOM focus).
- **Detailed Explanation:**
- Always hoist component definitions to module top level and pass dynamic values via props.

- **Example:**

```js
function Parent() {
  const [count, setCount] = useState(0);

  // BUG: New function identity on every Parent render -> destroys Input state!
  function NestedInput() {
    const [text, setText] = useState("");
    return <input value={text} onChange={(e) => setText(e.target.value)} />;
  }

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
      <NestedInput />
    </>
  );
}
```

- **Common Trap:** Never nest `function SubComponent() {}` inside another component body—define it outside at module scope.

---
