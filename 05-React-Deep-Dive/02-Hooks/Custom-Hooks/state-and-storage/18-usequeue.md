# Implementation

`useQueue` is a custom React hook that manages a **FIFO (First-In, First-Out)** queue data structure in reactive state, providing `add` (enqueue), `remove` (dequeue), `clear`, and `reset` helpers alongside read-only properties like `first`, `last`, `size`, and `queue`.

### Implementation

Because React state must be updated immutably to trigger re-renders, `add` appends items to the end of the array (`[...q, item]`) while `remove` slices off the front item (`q.slice(1)`) and returns the dequeued element:

```javascript
import { useState, useCallback } from "react";

export function useQueue(initialValue = []) {
  const [queue, setQueue] = useState(() => [...initialValue]);

  // Enqueue: adds an element (or multiple elements) to the back of the queue
  const add = useCallback((element) => {
    setQueue((prev) => [...prev, element]);
  }, []);

  // Dequeue: removes and returns the element at the front of the queue
  const remove = useCallback(() => {
    let removedElement;
    setQueue((prev) => {
      if (prev.length === 0) return prev; // Bail out if already empty
      const [first, ...rest] = prev;
      removedElement = first;
      return rest;
    });
    return removedElement;
  }, []);

  // Empties the entire queue
  const clear = useCallback(() => {
    setQueue((prev) => (prev.length === 0 ? prev : []));
  }, []);

  // Restores the initial queue values
  const reset = useCallback(() => {
    setQueue([...initialValue]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    add,
    remove,
    clear,
    reset,
    first: queue[0],
    last: queue[queue.length - 1],
    size: queue.length,
    queue,
  };
}
```

### Usage Example

`useQueue` is well-suited for toast notification stacks, sequential job/upload processors, and customer support or print queues where items must be processed in strict arrival order:

```js
import { useQueue } from "./useQueue";

function NotificationQueue() {
  const { add, remove, clear, first, last, size, queue } = useQueue([
    "Welcome back!",
    "Sync completed",
  ]);

  const enqueueTask = () => {
    const id = Math.floor(Math.random() * 1000);
    add(`Task #${id} queued at ${new Date().toLocaleTimeString()}`);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={enqueueTask}>
          Enqueue Item
        </button>
        <button type="button" onClick={remove} disabled={size === 0}>
          Process Next (Dequeue)
        </button>
        <button type="button" onClick={clear} disabled={size === 0}>
          Clear Queue
        </button>
      </div>

      <p>
        <strong>Queue Size:</strong> {size} | <strong>Up Next (First):</strong>{" "}
        {first ?? "None"} | <strong>Most Recent (Last):</strong>{" "}
        {last ?? "None"}
      </p>

      <ol>
        {queue.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ol>
    </div>
  );
}
```

### API Reference

| Property / Method  | Type                | Description                                                    |
| ------------------ | ------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **`add(element)`** | `(item: T) => void` | Appends `element` to the tail (end) of the queue.              |
| **`remove()`**     | `() => T            | undefined`                                                     | Removes the head (front) element from the queue and returns it (`undefined` if empty). |
| **`clear()`**      | `() => void`        | Removes all elements from the queue (no-op if already empty).  |
| **`reset()`**      | `() => void`        | Resets the queue back to `initialValue`.                       |
| **`first`**        | `T                  | undefined`                                                     | Peeks at the element at the front of the queue without removing it.                    |
| **`last`**         | `T                  | undefined`                                                     | Peeks at the element at the back of the queue without removing it.                     |
| **`size`**         | `number`            | Current number of items waiting in the queue.                  |
| **`queue`**        | `T[]`               | Read-only array snapshot of all queued elements in FIFO order. |

### Important Nuance with `remove()` Return Value

In React 18+ **Automatic Batching** or `<StrictMode>`, the updater function inside `setQueue((prev) => ...)` may be deferred until the render phase or invoked twice in development. If you rely on the return value of `remove()` synchronously inside an event handler while batching multiple updates, reading `first` directly from the hook's return value (e.g., `const nextItem = first; remove();`) is always deterministic.
