# Question 61: What is useId used for in React?

### Question 61: What is `useId` used for in React?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `useId` generates a unique, deterministic string ID stable across both server rendering (SSR) and client hydration, primarily used to link accessible HTML attributes like `<label htmlFor>` and `aria-describedby`.
- **Detailed Explanation:**
- Calling `Math.random()` or incrementing a global counter during render causes SSR/client hydration mismatches; `useId` derives IDs from the component's deterministic tree path.

- **Example:**

```js
function PasswordField() {
  const id = useId();
  return (
    <>
      <label htmlFor={`${id}-input`}>Password</label>
      <input
        id={`${id}-input`}
        type="password"
        aria-describedby={`${id}-hint`}
      />
      <p id={`${id}-hint`}>Must be at least 12 characters.</p>
    </>
  );
}
```

- **Do Not Use It for List Keys:** Never call `useId()` to generate keys for `.map()` items—keys must come from your underlying data.

---
