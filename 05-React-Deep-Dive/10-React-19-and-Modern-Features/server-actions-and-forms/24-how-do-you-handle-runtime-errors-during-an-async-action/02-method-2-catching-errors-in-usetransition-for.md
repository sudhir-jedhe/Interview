# Method 2: Catching Errors in useTransition (For Event Handlers)

## Method 2: Catching Errors in `useTransition` (For Event Handlers)

If an async action is invoked programmatically inside an event handler (e.g., `onClick`) using `useTransition`, wrap the async call in a standard `try/catch` block inside `startTransition`.

```js
import { useState, useTransition } from 'react';

export function DeleteButton({ itemId }: { itemId: string }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = () => {
    setError(null);

    // startTransition accepts async functions in React 19
    startTransition(async () => {
      try {
        const res = await fetch(`/api/items/${itemId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete item from server.');
      } catch (err: any) {
        // Catch runtime errors and store in component state
        setError(err.message);
      }
    });
  };

  return (
    <div>
      <button onClick={handleDelete} disabled={isPending}>
        {isPending ? 'Deleting...' : 'Delete'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

```

---
