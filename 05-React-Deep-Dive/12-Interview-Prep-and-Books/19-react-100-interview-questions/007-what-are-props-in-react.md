# Question 7: What are props in React?

### Question 7: What are props in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Props ("properties") are read-only inputs passed from a parent component to configure a child component's rendering and behavior.
- **Detailed Explanation:**
- Props can hold any JavaScript value: primitives, objects, arrays, callbacks, or JSX elements.
- Each render receives an immutable snapshot of its props.

- **Example:**

```js
function Avatar({ name, size = 48 }) {
  return <img alt={name} width={size} height={size} />;
}

export default function Profile() {
  return <Avatar name="Ada" size={64} />;
}
```

- **Do Not Mutate Props:** Props are strictly read-only in the child component. To change displayed data, update state in the owning parent component and pass new props down.

---
