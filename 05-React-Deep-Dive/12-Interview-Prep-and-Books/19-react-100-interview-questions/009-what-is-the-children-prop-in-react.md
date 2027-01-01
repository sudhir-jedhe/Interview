# Question 9: What is the children prop in React?

### Question 9: What is the `children` prop in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `children` is a special prop automatically populated with whatever JSX is nested inside a component's opening and closing tags, enabling flexible wrapper and layout composition.
- **Detailed Explanation:**
- Allows container components (`Card`, `Modal`, `Layout`) to style or arrange arbitrary content without knowing its inner structure ahead of time.

- **Example:**

```js
function Card({ children }) {
  return <section className="card">{children}</section>;
}

export default function Page() {
  return (
    <Card>
      <h2>Account Settings</h2>
      <button>Save Changes</button>
    </Card>
  );
}
```

- **Composition Over Configuration:** Passing JSX via `children` is cleaner and more extensible than adding dozens of specialized configuration props.

---
