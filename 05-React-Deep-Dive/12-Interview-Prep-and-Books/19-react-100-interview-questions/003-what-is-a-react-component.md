# Question 3: What is a React component?

### Question 3: What is a React component?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A React component is a reusable, self-contained unit of UI, typically written as a JavaScript function that accepts `props` and returns JSX.
- **Detailed Explanation:**
- Components can use React features like state (`useState`) and context (`useContext`) to compute their rendered JSX output.
- Component names must start with an **uppercase letter** so JSX distinguishes them from built-in lowercase HTML tags (`<div>`, `<span>`).

- **Example:**

```js
function UserCard({ name, role }) {
  return (
    <article className="card">
      <h2>{name}</h2>
      <p>{role}</p>
    </article>
  );
}
```

- **Common Mistake:** Always render components via JSX (`<UserCard/>`) rather than calling them like plain functions (`UserCard()`), so React can track their lifecycle and Hook state slots.

---
