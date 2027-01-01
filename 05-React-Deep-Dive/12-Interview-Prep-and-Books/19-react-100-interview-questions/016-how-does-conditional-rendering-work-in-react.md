# Question 16: How does conditional rendering work in React?

### Question 16: How does conditional rendering work in React?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** React uses standard JavaScript control flow—`if` / early returns, ternary operators (`? :`), logical `&&`, and returning `null`—to conditionally render JSX.
- **Detailed Explanation:**
- **`if` / Early Return:** Best when whole branches or component states diverge cleanly.
- **Ternary (`cond ? <A/> : <B/>`):** Best for inline binary choices.
- **Logical `&&` (`cond && <A/>`):** Best for optional elements, provided the left operand is strictly boolean.
- **`return null`:** Renders nothing while keeping the component mounted.

- **Example:**

```js
function NotificationBadge({ count }) {
  // Safe: explicit boolean check prevents rendering `0`
  return <div>{count > 0 && <span>{count} unread</span>}</div>;
}
```

- **Watch the `&&` Shortcut:** In JavaScript, `0 && <Badge/>` evaluates to `0`, causing React to render the digit `0` on screen. Always coerce numeric conditions (`count > 0` or `Boolean(count)`).

---
