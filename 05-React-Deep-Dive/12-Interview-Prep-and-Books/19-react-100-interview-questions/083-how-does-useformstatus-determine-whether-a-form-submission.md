# Question 83: How does useFormStatus determine whether a form submission is pending?

### Question 83: How does `useFormStatus` determine whether a form submission is pending?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `useFormStatus()` reads the submission state (`{ pending, data, method, action }`) of the **nearest ancestor `<form>**`via internal Context—so it must be called inside a child component rendered *within* the`<form>`, not in the component rendering the `<form>` itself.
- **Detailed Explanation:**
- Enables reusable `<SubmitButton/>` components that disable themselves automatically without prop drilling `isSubmitting`.

- **Example:**

```js
function SubmitButton() {
  const { pending } = useFormStatus(); // Reads parent <form> status
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving..." : "Save"}
    </button>
  );
}

function SettingsForm({ saveAction }) {
  return (
    <form action={saveAction}>
      <input name="title" />
      <SubmitButton />
    </form>
  );
}
```

- **Common Trap:** Calling `useFormStatus()` directly inside `SettingsForm` (sibling/parent of `<form>`) will always return `pending: false`.

---
