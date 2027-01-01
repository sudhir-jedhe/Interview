# Question 23: What does lifting state up mean in React?

### Question 23: What does lifting state up mean in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Lifting state up means moving shared state from sibling components into their closest common ancestor so that a single source of truth flows down via props and updates via callback handlers.
- **Detailed Explanation:**
- Prevents sibling states from drifting out of sync when multiple components need to reflect or coordinate the same data (such as an accordion where only one panel opens at a time).

- **Example:**

```js
function Accordion() {
  const [activeId, setActiveId] = useState("a");

  return (
    <>
      <Panel
        id="a"
        isOpen={activeId === "a"}
        onSelect={() => setActiveId("a")}
      />
      <Panel
        id="b"
        isOpen={activeId === "b"}
        onSelect={() => setActiveId("b")}
      />
    </>
  );
}
```

- **Interview Tip:** Lift state only to the **closest common parent** that needs it—not automatically to the top-level `App` component.

---
