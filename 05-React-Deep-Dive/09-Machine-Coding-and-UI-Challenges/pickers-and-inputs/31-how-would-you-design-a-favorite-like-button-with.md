𝗛𝗼𝘄 𝘄𝗼𝘂𝗹𝗱 𝘆𝗼𝘂 𝗱𝗲𝘀𝗶𝗴𝗻 𝗮 𝗳𝗮𝘃𝗼𝗿𝗶𝘁𝗲 / 𝗹𝗶𝗸𝗲 𝗯𝘂𝘁𝘁𝗼𝗻 𝘄𝗶𝘁𝗵 𝗼𝗽𝘁𝗶𝗺𝗶𝘀𝘁𝗶𝗰 𝘂𝗽𝗱𝗮𝘁𝗲𝘀?

- How would you update the UI immediately before the server responds?
- How would you roll back the UI if the API call fails?

Designing a favorite/like button with **optimistic updates** is a classic Frontend Low-Level Design (LLD) scenario. It tests your ability to deliver instant UI feedback ($< 16\text{ms}$) while maintaining strict consistency with backend servers, gracefully handling network failures, and preventing race conditions caused by rapid double-clicking.

Below is the architectural flow and a complete production React implementation.

---

### System Architecture & State Flow

```text
 User Clicks "Like"
        │
        ▼
 1. Immediate UI Mutate (Optimistic Update)
    ├── count = count + 1
    └── isLiked = true
        │
        ├──► 2. Dispatch Async API Request to Server
        │
        ├─── IF API Success ──────────────────────────────────────────┐
        │    └─► Confirm state (or sync with server response)          │
        │                                                             │
        └─── IF API Fails (or Network Error) ─────────────────────────┤
             ├─► Rollback UI state (count = count - 1, isLiked = false)│
             └─► Display Error Toast / Notification                   │

```

---

### Key LLD Challenges & Solutions

| Challenge                          | Solution Strategy                                                                                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Race Conditions (Rapid Clicks)** | Cancel ongoing/previous API requests using `AbortController` or debounce network dispatches so out-of-order network responses don't corrupt UI state. |
| **Failure Rollback**               | Store the **previous state snapshot** in a React `ref` or state variable before applying optimistic changes. If the API fails, restore the snapshot.  |
| **Debouncing Network Requests**    | For frequent toggles (like clicking like/unlike repeatedly), queue local state immediately while debouncing the network call to reduce API load.      |

---

### Complete Production Implementation (TypeScript + React)

Here is a robust implementation using native React hooks (`useState`, `useRef`, `useCallback`) that handles immediate updates, server rollback, and request cancellation.

#### 1. Custom Hook: `useOptimisticLike`

```typescript
import { useState, useRef, useCallback } from 'react';

interface LikeState {
  isLiked: boolean;
  likeCount: number;
}

interface UseOptimisticLikeOptions {
  initialIsLiked: boolean;
  initialLikeCount: number;
  onApiToggle: (nextIsLiked: boolean, signal: AbortSignal) => Promise<void>;
  onError?: (error: Error) => void;
}

export function useOptimisticLike({
  initialIsLiked,
  initialLikeCount,
  onApiToggle,
  onError,
}: UseOptimisticLikeOptions) {
  const [state, setState] = useState<LikeState>({
    isLiked: initialIsLiked,
    likeCount: initialLikeCount,
  });

  const [isLoading, setIsLoading] = useState(false);

  // Store active AbortController to cancel pending requests if user clicks again rapidly
  const abortControllerRef = useRef<AbortController | null>(null);

  const toggleLike = useCallback(async () => {
    // 1. Cancel previous in-flight request if user rapidly clicks
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // 2. Snapshot current state BEFORE optimistic mutation (for rollback)
    let previousState: LikeState = { ...state };

    setState((prev) => {
      previousState = prev; // Keep reference to exact current state
      const nextIsLiked = !prev.isLiked;
      return {
        isLiked: nextIsLiked,
        likeCount: nextIsLiked ? prev.likeCount + 1 : Math.max(0, prev.likeCount - 1),
      };
    });

    const targetIsLiked = !previousState.isLiked;
    setIsLoading(true);

    try {
      // 3. Dispatch Network Request
      await onApiToggle(targetIsLiked, controller.signal);
      setIsLoading(false);
    } catch (error: any) {
      // Ignore errors caused by manual request cancellation on rapid clicks
      if (error.name === 'AbortError') {
        return;
      }

      console.error('Like API failed. Rolling back UI state...', error);

      // 4. ROLLBACK UI STATE ON FAILURE
      setState(previousState);
      setIsLoading(false);

      if (onError) {
        onError(error);
      }
    }
  }, [state, onApiToggle, onError]);

  return {
    isLiked: state.isLiked,
    likeCount: state.likeCount,
    isLoading,
    toggleLike,
  };
}

```

---

#### 2. Like Button UI Component (`LikeButton.tsx`)

```tsx
import React from 'react';
import { useOptimisticLike } from './useOptimisticLike';

interface LikeButtonProps {
  itemId: string;
  initialIsLiked: boolean;
  initialLikeCount: number;
  onNotifyError?: (message: string) => void;
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  itemId,
  initialIsLiked,
  initialLikeCount,
  onNotifyError,
}) => {
  // Simulated Async API Call
  const handleApiToggle = async (nextIsLiked: boolean, signal: AbortSignal) => {
    const response = await fetch(`/api/v1/items/${itemId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isLiked: nextIsLiked }),
      signal, // Attach AbortSignal to cancel HTTP request if needed
    });

    if (!response.ok) {
      throw new Error('Failed to update like status on server');
    }
  };

  const { isLiked, likeCount, toggleLike } = useOptimisticLike({
    initialIsLiked,
    initialLikeCount,
    onApiToggle: handleApiToggle,
    onError: (err) => {
      onNotifyError?.(err.message || 'Network error. Please try again.');
    },
  });

  return (
    <button
      onClick={toggleLike}
      className={`like-button ${isLiked ? 'liked' : ''}`}
      aria-label={isLiked ? 'Unlike item' : 'Like item'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        borderRadius: '20px',
        border: '1px solid #cbd5e1',
        backgroundColor: isLiked ? '#fef2f2' : '#ffffff',
        color: isLiked ? '#ef4444' : '#64748b',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 600,
        transition: 'all 0.15s ease-in-out',
      }}
    >
      <span
        style={{
          transform: isLiked ? 'scale(1.2)' : 'scale(1)',
          transition: 'transform 0.15s ease-in-out',
        }}
      >
        {isLiked ? '❤️' : '🤍'}
      </span>
      <span>{likeCount}</span>
    </button>
  );
};

```

---

### Alternative: TanStack Query (React Query) Optimistic Updates

If your application uses **TanStack Query**, optimistic updates and automatic rollbacks can be implemented declaratively using `useMutation`:

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useOptimisticLikeMutation(itemId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (nextIsLiked: boolean) => {
      await fetch(`/api/v1/items/${itemId}/like`, {
        method: 'POST',
        body: JSON.stringify({ isLiked: nextIsLiked }),
      });
    },

    // 1. Before API call executes, run optimistic update
    onMutate: async (nextIsLiked) => {
      // Cancel outgoing refetches so they don't overwrite optimistic update
      await queryClient.cancelQueries({ queryKey: ['item', itemId] });

      // Snapshot previous state
      const previousItem = queryClient.getQueryData(['item', itemId]);

      // Optimistically update cache
      queryClient.setQueryData(['item', itemId], (old: any) => ({
        ...old,
        isLiked: nextIsLiked,
        likeCount: nextIsLiked ? old.likeCount + 1 : old.likeCount - 1,
      }));

      // Return context object containing snapshot
      return { previousItem };
    },

    // 2. IF API FAILS: Roll back to previous snapshot context
    onError: (err, newTodo, context) => {
      if (context?.previousItem) {
        queryClient.setQueryData(['item', itemId], context.previousItem);
      }
    },

    // 3. Always refetch after error or success to sync with ground truth
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['item', itemId] });
    },
  });
}

```

---

### Key Takeaways for LLD Interviews

1. **Immediate Execution:** Mutate local component state before making the network call.
2. **Snapshotting:** Save a snapshot of state before the mutation to allow precise rollbacks on HTTP 4xx/5xx or timeout errors.
3. **Concurrency Control:** Use `AbortController` or debouncing to manage rapid clicks and prevent out-of-order network responses.

*********************************

This is a very good **Senior React Developer LLD scenario**. Your implementation has the right overall idea, but there are a few important concurrency issues that I would fix before calling it production-ready.

## **1. Problems in the current implementation**

| Issue                             | Why it matters                                                                                   | Recommended fix                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `previousState` inside `setState` | React may execute updater functions later; reading the variable immediately afterward is unsafe. | Calculate the next state from a synchronous ref or use a mutation queue. |
| Aborting the previous request     | Aborting a browser request does not guarantee the server didn't process it.                      | Use request sequencing or serialized mutations.                          |
| Rollback to an old snapshot       | An older failed request can overwrite a newer user action.                                       | Roll back only the failed operation, or serialize requests.              |
| `isLoading` boolean               | One request can finish while another is still pending.                                           | Track the active operation or pending count.                             |
| Missing response validation       | A failed HTTP response must be treated as an error.                                              | Check `response.ok`.                                                     |

**Important interview point:** `AbortController` is useful for cancelling unnecessary requests, but it is not a consistency mechanism.

## **2. Recommended design**

For a favorite button, I would use a **latest-intent-wins, serialized request strategy**:

1. Update the UI immediately.
2. Remember the last confirmed server state.
3. Send the desired state to the API.
4. If another click happens while the request is pending, update the UI immediately but remember the latest desired state.
5. After the current request finishes, send the latest desired state if it differs from the confirmed state.
6. If the request fails, restore the confirmed state and show an error.

This avoids out-of-order responses and stale snapshot rollbacks.

## **3. Production-oriented React hook**

```typescript

import { useCallback, useRef, useState } from "react";

type LikeState = {
  isLiked: boolean;
  likeCount: number;
};

type Options = {
  initialIsLiked: boolean;
  initialLikeCount: number;
  onApiToggle: (isLiked: boolean) => Promise<void>;
  onError?: (error: unknown) => void;
};

export function useOptimisticLike({
  initialIsLiked,
  initialLikeCount,
  onApiToggle,
  onError,
}: Options) {
  const [state, setState] = useState<LikeState>({
    isLiked: initialIsLiked,
    likeCount: initialLikeCount,
  });

  const [isLoading, setIsLoading] = useState(false);

  // Latest state confirmed by the server
  const confirmedRef = useRef<LikeState>({
    isLiked: initialIsLiked,
    likeCount: initialLikeCount,
  });

  // Latest state requested by the user
  const desiredRef = useRef(initialIsLiked);

  // Prevent multiple concurrent requests
  const runningRef = useRef(false);

  const syncRequests = useCallback(async () => {
    if (runningRef.current) return;

    runningRef.current = true;
    setIsLoading(true);

    try {
      while (
        desiredRef.current !== confirmedRef.current.isLiked
      ) {
        const target = desiredRef.current;

        try {
          await onApiToggle(target);

          confirmedRef.current = {
            isLiked: target,
            likeCount: Math.max(
              0,
              confirmedRef.current.likeCount +
                (target ? 1 : -1)
            ),
          };
        } catch (error) {
          // Restore confirmed state if the latest intent failed
          desiredRef.current = confirmedRef.current.isLiked;

          setState(confirmedRef.current);
          onError?.(error);
          break;
        }
      }
    } finally {
      runningRef.current = false;
      setIsLoading(false);
    }
  }, [onApiToggle, onError]);

  const toggleLike = useCallback(() => {
    const nextLiked = !desiredRef.current;

    // Update intent synchronously
    desiredRef.current = nextLiked;

    // Optimistic UI update
    setState((previous) => ({
      isLiked: nextLiked,
      likeCount: Math.max(
        0,
        previous.likeCount +
          (nextLiked ? 1 : -1)
      ),
    }));

    void syncRequests();
  }, [syncRequests]);

  return {
    ...state,
    isLoading,
    toggleLike,
  };
}

```

This implementation serializes requests and coalesces rapid clicks into the latest desired state. In a real application, also handle component unmounting and changing initial server data when switching item IDs.

## **4. Example API contract**

Prefer an endpoint that sets the desired state rather than blindly toggling it.

```http

PUT /api/v1/items/123/favorite
Content-Type: application/json

{
  "isFavorite": true
}

```

Why?

- `PUT` expresses the desired resource state.
- Repeating the same request is naturally easier to make idempotent.
- The server can return the authoritative favorite status and count.

The backend should still enforce authentication, authorization, and consistency. The frontend cannot guarantee that a request was processed exactly once.

## **5. Interview follow-up questions**

1\. Why is optimistic UI useful?It provides immediate feedback without waiting for network latency. The UI changes first, and the server confirms the operation later.2. Why not simply use AbortController?3. What happens if the user clicks Like, Unlike, Like rapidly?4. What if the server succeeds but the response is lost?5. How would you implement this with TanStack Query?

## **6. Strong interview conclusion**

You can explain it this way:

> "I would implement optimistic updates so the UI responds immediately. I would maintain the latest desired state separately from the last server-confirmed state. I would serialize or coordinate requests to prevent race conditions, restore confirmed state on failure, and reconcile with the server after successful mutations. For production, I would also make the API idempotent so retries and duplicate requests don't corrupt the favorite count."

**The key distinction:** Optimistic UI improves perceived performance; backend consistency ensures correctness.

Here are the **five interview answers**, with practical examples and senior-level explanations.

## **1. Why is optimistic UI useful?**

Optimistic UI updates the interface immediately without waiting for the API response.

**Example:** A user clicks Like.

- UI immediately changes from 🤍 to ❤️.
- Like count increases from 100 to 101.
- API request runs in the background.
- If the API succeeds, the UI remains updated.
- If the API fails, the UI rolls back to the previous state.

**Interview answer:**

"Optimistic UI improves perceived performance by providing instant feedback. It makes applications feel responsive, especially when network latency is high. We maintain the previous state so we can roll back if the server rejects the operation."

## **2. Why not simply use AbortController?**

`AbortController` cancels a client-side HTTP request, but it does not guarantee that the server hasn't already processed it.

Consider this scenario:

1. User clicks Like.
2. Request A reaches the server.
3. User clicks Unlike.
4. Browser aborts Request A and sends Request B.
5. Server may still process Request A after Request B.

The final server state could be incorrect if requests are processed out of order.

**Better approach:**

- Use `AbortController` for requests that are safe to cancel, such as search requests.
- Use request sequencing or serialized mutations for state-changing operations.
- Use idempotent APIs to protect backend consistency.

**Interview answer:**

"AbortController is useful for cancelling unnecessary network requests, but it doesn't guarantee server-side cancellation. For important mutations, I would use request coordination and backend idempotency rather than relying only on request cancellation."

## **3. What happens if the user clicks Like, Unlike, Like rapidly?**

Suppose the initial state is:

**Initial state**

Not liked

# **100 likes**

1. **First click — Like**

   UI: ❤️ 101 likes
2. **Second click — Unlike**

   UI: 🤍 100 likes
3. **Third click — Like**

   UI: ❤️ 101 likes

**Final desired state**

# **❤️ 101**

The UI should immediately reflect the latest user intention.

**Potential problem:** Three independent API requests can complete in a different order from which they were sent.

<details><summary>Show Solution</summary>


Use a serialized request queue:

1. Update UI immediately on every click.
2. Keep the latest desired state in a ref.
3. Allow only one mutation request at a time.
4. When the request completes, compare the desired state with the confirmed server state.
5. Send another request only if they differ.

**Interview answer:**

"I would use a latest-intent-wins strategy. The UI updates immediately, but network mutations are coordinated so older responses cannot overwrite newer user actions."


</details>

## **4. What if the server succeeds but the response is lost?**

This is an important distributed-systems scenario.

Example:

1. User clicks Like.
2. Server successfully updates the favorite status.
3. Network connection drops before the response reaches the browser.
4. Frontend assumes the request failed.
5. Frontend rolls back to Unlike.

Now the frontend and backend disagree.

**Client state vs server state**

Frontend

# **🤍 Unlike**

Rolled back

Backend

# **❤️ Like**

Update succeeded

State inconsistency

**How do we solve it?**

- Use an idempotent API that sets the desired state (`isFavorite: true`) rather than blindly toggling it.
- Use an idempotency key for safe retries when appropriate.
- On an uncertain network failure, refetch the authoritative server state.
- Reconcile the UI with the server response.

Example:

```http
PUT /api/items/123/favorite

{
  "isFavorite": true
}
```

Repeating this request should leave the item favorited, rather than incrementing the count repeatedly.

**Interview answer:**

"A network failure doesn't necessarily mean the server operation failed. I would treat this as an uncertain outcome, retry safely using idempotency, or fetch the latest server state to reconcile the UI."

## **5. How would you implement this with TanStack Query?**

TanStack Query provides mutation lifecycle callbacks that make optimistic updates easier.

The important callbacks are:

| Callback    | Responsibility                                          |
| ----------- | ------------------------------------------------------- |
| `onMutate`  | Update the cache optimistically and save previous data. |
| `onError`   | Restore the previous cache state.                       |
| `onSuccess` | Update cache with authoritative server response.        |
| `onSettled` | Refetch or reconcile server data.                       |

**Example implementation:**

```typescript

import { useMutation, useQueryClient } from "@tanstack/react-query";

type Item = {
  id: string;
  isFavorite: boolean;
  favoriteCount: number;
};

function useFavorite(itemId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isFavorite: boolean): Promise<Item> => {
      const response = await fetch(
        `/api/items/${itemId}/favorite`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ isFavorite }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite");
      }

      return response.json();
    },

    onMutate: async (isFavorite) => {
      const queryKey = ["item", itemId];

      // Stop ongoing fetches from overwriting optimistic data
      await queryClient.cancelQueries({ queryKey });

      // Save previous cache state
      const previousItem =
        queryClient.getQueryData<Item>(queryKey);

      // Optimistically update cache
      queryClient.setQueryData<Item>(
        queryKey,
        (old) => {
          if (!old) return old;

          return {
            ...old,
            isFavorite,
            favoriteCount: Math.max(
              0,
              old.favoriteCount +
                (isFavorite ? 1 : -1)
            ),
          };
        }
      );

      return { previousItem };
    },

    onError: (_error, _isFavorite, context) => {
      // Roll back on failure
      if (context?.previousItem) {
        queryClient.setQueryData(
          ["item", itemId],
          context.previousItem
        );
      }
    },

    onSuccess: (serverItem) => {
      // Use authoritative server response
      queryClient.setQueryData(
        ["item", itemId],
        serverItem
      );
    },

    onSettled: () => {
      // Reconcile with server
      queryClient.invalidateQueries({
        queryKey: ["item", itemId],
      });
    },
  });
}

```

Usage:

```typescript
function FavoriteButton({ item }: { item: Item }) {
  const mutation = useFavorite(item.id);

  return (
    <button
      onClick={() =>
        mutation.mutate(!item.isFavorite)
      }
    >
      {item.isFavorite ? "❤️" : "🤍"}
      {item.favoriteCount}
    </button>
  );
}
```

**Important production consideration:** This simple TanStack Query example works well for basic optimistic mutations, but concurrent mutations can cause stale snapshot rollbacks. For rapid clicks, coordinate mutations per item, or use a latest-intent-wins queue and reconcile after pending mutations finish.

## **Final interview revision**

| Question                 | Key concept to remember                          |
| ------------------------ | ------------------------------------------------ |
| Why optimistic UI?       | Better perceived performance                     |
| Why not AbortController? | Client cancellation ≠ server cancellation        |
| Rapid clicks?            | Latest intent wins + serialized requests         |
| Response lost?           | Uncertain outcome + idempotency + reconciliation |
| TanStack Query?          | `onMutate`, `onError`, `onSuccess`, `onSettled`  |

**Senior-level takeaway:** Optimistic updates solve the user-experience problem. Request coordination and backend idempotency solve the consistency problem.
