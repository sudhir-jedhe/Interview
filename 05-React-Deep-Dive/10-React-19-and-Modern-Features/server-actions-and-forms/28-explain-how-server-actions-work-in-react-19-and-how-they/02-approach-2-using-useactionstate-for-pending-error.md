# Approach 2: Using useActionState for Pending & Error States

### Approach 2: Using `useActionState` for Pending & Error States

When you need to track loading state or capture error messages returned by the server, pair the action with React 19's **`useActionState`**:

```js
// UpdateProfile.tsx (Client Component)
"use client";

import { useActionState } from "react";
import { updateProfile } from "@/app/actions";

export function UpdateProfile() {
  // useActionState wraps the Server Action
  const [state, formAction, isPending] = useActionState(updateProfile, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction}>
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state.success && <p style={{ color: "green" }}>Profile updated!</p>}

      <input type="text" name="username" disabled={isPending} />

      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Update"}
      </button>
    </form>
  );
}
```

---
