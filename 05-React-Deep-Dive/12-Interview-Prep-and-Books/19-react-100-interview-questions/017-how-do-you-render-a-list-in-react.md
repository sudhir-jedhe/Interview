# Question 17: How do you render a list in React?

### Question 17: How do you render a list in React?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** Transform arrays into JSX elements using `Array.prototype.map()` and assign each top-level sibling element a unique, stable `key` prop.
- **Detailed Explanation:**
- React has no custom template loop directives (`v-for` / `*ngFor`); standard JavaScript array methods (`filter`, `map`, `slice`) are used inside `{ ... }`.

- **Example:**

```js
const users = [
  { id: "u1", name: "Mina" },
  { id: "u2", name: "Ravi" },
];

export default function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

- **Interview Tip:** Always mention both parts: `.map()` produces the element array, and stable `key` props preserve item identity across updates.

---
