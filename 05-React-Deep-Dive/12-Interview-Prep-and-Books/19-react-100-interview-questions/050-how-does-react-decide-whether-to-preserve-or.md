# Question 50: How does React decide whether to preserve or reset component state?

### Question 50: How does React decide whether to preserve or reset component state?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** React ties component state to its **element type and position (or `key`)** in the UI tree; rendering the same component type at the same position preserves state, while changing its element type or `key` unmounts it and resets all state.
- **Detailed Explanation:**
- Passing a dynamic `key` to a non-list component is a clean pattern to force a complete state reset when switching entities (e.g., switching chat recipients or editing a different form record).

- **Example:**

```js
function Messenger({ recipient }) {
  // Changing `key` resets draft text state inside <Chat /> automatically
  return <Chat key={recipient.id} recipient={recipient} />;
}
```

- **Interview Nuance:** Keys establish identity among siblings anywhere in JSX—not solely inside `.map()` arrays.

---
