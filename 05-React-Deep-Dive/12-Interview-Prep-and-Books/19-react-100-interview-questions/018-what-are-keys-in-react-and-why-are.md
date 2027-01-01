# Question 18: What are keys in React, and why are they important?

### Question 18: What are keys in React, and why are they important?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Keys are stable, sibling-unique identifiers that tell React which list item corresponds to which element across renders, allowing React to preserve state and reorder DOM nodes accurately rather than destroying and recreating them.
- **Detailed Explanation:**
- Keys should come from persistent data identifiers (e.g., database `id` or UUID).
- Keys only need to be unique among **immediate siblings**, not globally across the entire app.

- **Example:**

```js
{
  todos.map((todo) => <TodoItem key={todo.id} id={todo.id} text={todo.text} />);
}
```

- **Key Is Not a Normal Prop:** React consumes `key` internally and strips it from `props`—if the child component needs the ID value, pass it explicitly via another prop like `id={todo.id}`.

---
