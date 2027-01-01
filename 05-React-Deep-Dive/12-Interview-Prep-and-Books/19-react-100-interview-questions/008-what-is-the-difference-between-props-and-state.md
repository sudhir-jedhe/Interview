# Question 8: What is the difference between props and state in React?

### Question 8: What is the difference between props and state in React?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Props are external inputs passed down by a parent component, whereas state is internal component memory owned and updated by the component itself via state setters.
- **Detailed Comparison:**

| Feature               | Props                                 | State                                    |
| --------------------- | ------------------------------------- | ---------------------------------------- |
| **Source**            | Passed from parent component          | Owned inside component via Hooks         |
| **Mutated Directly?** | No (read-only)                        | No (updated via setter function)         |
| **Purpose**           | Configure a component                 | Track changing data across renders       |
| **Triggers Render?**  | When parent re-renders with new props | When state setter queues a changed value |

- **Example:**

```js
function Toggle({ label }) {
  // `label` is a prop
  const [on, setOn] = useState(false); // `on` is local state
  return (
    <button onClick={() => setOn(!on)}>
      {label}: {on ? "ON" : "OFF"}
    </button>
  );
}
```

- **Interview Tip:** Frame the distinction around **data ownership**: props represent data owned by an ancestor; state represents data owned locally by the component.

---
