# Method 1: The useRef and useEffect Approach (Standard)

## Method 1: The `useRef` and `useEffect` Approach (Standard)

The most common approach is to attach a React `ref` to the `<form>` element. You can then watch the `state` returned by your action using a `useEffect` hook. When the state indicates a success, you trigger the native HTML `reset()` method.

```js
import { useActionState, useRef, useEffect } from "react";

async function sendMessage(prevState, formData) {
  const message = formData.get("message");

  // Simulate network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!message) {
    return { success: false, error: "Message cannot be empty." };
  }

  return { success: true, error: null };
}

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendMessage, {
    success: false,
    error: null,
  });

  // 1. Create a reference to the form
  const formRef = useRef(null);

  // 2. Watch for success state changes
  useEffect(() => {
    if (state.success) {
      formRef.current?.reset(); // Clears all uncontrolled inputs
    }
  }, [state.success]);

  return (
    // 3. Attach the ref to the form element
    <form action={formAction} ref={formRef}>
      <label>
        Message:
        <textarea name="message" disabled={isPending} />
      </label>

      <button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Send Message"}
      </button>

      {state.success && <p style={{ color: "green" }}>Message sent!</p>}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </form>
  );
}
```

---
