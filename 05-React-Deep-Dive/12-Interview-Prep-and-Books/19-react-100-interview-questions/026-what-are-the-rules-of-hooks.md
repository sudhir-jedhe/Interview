# Question 26: What are the Rules of Hooks?

### Question 26: What are the Rules of Hooks?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Standard Hooks must be called **only at the top level** of a React function component or custom Hook (never inside conditionals, loops, or nested callbacks) so React can rely on an identical Hook call order across every render.
- **Detailed Explanation:**
- Internally, React stores Hook state in a linked list/array indexed by call order during render. Skipping a Hook inside an `if` block shifts indices for all subsequent Hooks and corrupts state.
- Note: The React 19 `use()` API is an explicit exception that _can_ be called conditionally or inside loops.

- **Example:**

```js
function Profile({ isEditing }) {
  // Good: top-level unconditional Hook calls
  const [name, setName] = useState("Ada");

  if (!isEditing) return <span>{name}</span>;
  // Bad: calling useState() after an early return breaks call order!
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
```

- **Interview Tip:** Always explain **why** the rule exists (React tracks Hook slots by call index), not merely that it's a linter rule.

---
