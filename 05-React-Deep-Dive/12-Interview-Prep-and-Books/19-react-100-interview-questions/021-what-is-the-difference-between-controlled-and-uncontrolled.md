# Question 21: What is the difference between controlled and uncontrolled components in Reac

### Question 21: What is the difference between controlled and uncontrolled components in React?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** A **controlled** component has its value driven by React state/props via `value` and `onChange`, whereas an **uncontrolled** component lets the DOM (or internal state) manage its own value, accessed via `defaultValue` or a `ref`.
- **Detailed Comparison:**

| Feature                             | Controlled Component       | Uncontrolled Component                    |
| ----------------------------------- | -------------------------- | ----------------------------------------- |
| **Source of Truth**                 | React state / parent props | DOM element (or internal state)           |
| **Input Props**                     | `value` + `onChange`       | `defaultValue` / `defaultChecked` + `ref` |
| **Instant Validation / Formatting** | Easy on every keystroke    | Read on submit or blur                    |
| **Boilerplate**                     | More explicit wiring       | Minimal wiring                            |

- **Example:**

```js
// Uncontrolled input
function UncontrolledForm() {
  const inputRef = useRef(null);
  return <input defaultValue="Ada" ref={inputRef} />;
}
```

- **Important Distinction:** Neither pattern is universally superior—use controlled inputs when you need live validation, conditional disabling, or synchronized state, and uncontrolled inputs (or `<form action={...}>`) for simple forms.

---
