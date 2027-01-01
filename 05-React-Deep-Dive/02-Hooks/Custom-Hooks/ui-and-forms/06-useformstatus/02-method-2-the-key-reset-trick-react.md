# Method 2: The key Reset Trick (React-Specific)

## Method 2: The `key` Reset Trick (React-Specific)

In React, changing the `key` prop on a component forces React to destroy the old component and completely mount a new one. By attaching a dynamic `key` to your `<form>`, you can force it to remount (and thus clear all inputs) whenever the server returns a new timestamp or unique ID.

This method requires less code and no `useEffect`, making it a very clean alternative.

```js
import { useActionState } from "react";

async function addComment(prevState, formData) {
  // Simulate network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Return a new unique timestamp on success
  return {
    message: "Comment added!",
    successId: Date.now(),
  };
}

export default function CommentForm() {
  const [state, formAction, isPending] = useActionState(addComment, {
    message: "",
    successId: "initial-key",
  });

  return (
    // The form completely remounts whenever successId changes,
    // instantly wiping all uncontrolled input values.
    <form action={formAction} key={state.successId}>
      {state.message && <p>{state.message}</p>}

      <input type="text" name="comment" placeholder="Write a comment..." />
      <button type="submit" disabled={isPending}>
        Submit
      </button>
    </form>
  );
}
```

### Which should you choose?

- Use **Method 1 (`useRef`)** if your form is highly complex, contains heavy components, or has CSS animations, as destroying and remounting the entire form might cause slight visual jitter.
- Use **Method 2 (`key` prop)** if you want the cleanest code possible and have a relatively simple form where remounting is visually unnoticeable.
