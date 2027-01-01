# Method 1: Using useActionState (Recommended for Forms)

## Method 1: Using `useActionState` (Recommended for Forms)

When working with forms or mutations managed by `useActionState`, runtime errors are best handled by catching them inside the action function and returning an **error object** as part of the action state. This avoids throwing unhandled exceptions that break the UI.

### Code Example: Returning Error State

```js
import { useActionState } from 'react';

// 1. Define action state shape
interface ActionState {
  data: string | null;
  error: string | null;
}

// 2. Action function catching runtime errors internally
async function submitDataAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const query = formData.get('query') as string;

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      // Handle known HTTP error statuses
      return { data: null, error: `Server error: HTTP ${res.status}` };
    }

    const result = await res.json();
    return { data: result.message, error: null };
  } catch (err) {
    // Catch unexpected network crashes or runtime errors
    return {
      data: null,
      error: err instanceof Error ? err.message : 'An unexpected network error occurred.',
    };
  }
}

// 3. Component consuming state
export function SearchForm() {
  const [state, formAction, isPending] = useActionState(submitDataAction, {
    data: null,
    error: null,
  });

  return (
    <form action={formAction}>
      <input type="text" name="query" required disabled={isPending} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit'}
      </button>

      {/* Render runtime error cleanly */}
      {state.error && (
        <p style={{ color: 'red', marginTop: '8px' }}>⚠️ {state.error}</p>
      )}

      {/* Render success result */}
      {state.data && <p style={{ color: 'green' }}>✅ {state.data}</p>}
    </form>
  );
}

```

---
