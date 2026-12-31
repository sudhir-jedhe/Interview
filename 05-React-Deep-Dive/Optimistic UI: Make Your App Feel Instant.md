Optimistic UI is an important technique for senior React developers because it improves **perceived performance by updating the interface before the server confirms the operation**.

But there is a critical production-level distinction:

**Optimistic UI is not simply updating the UI early and reverting it on failure. It is managing temporary client state while keeping it consistent with the authoritative server state.**

Let's explore the implementation, concurrency problems and production edge cases.

# **1. Traditional UI vs Optimistic UI**

**Traditional approach**

1. Click Like
2. Send API request
3. Wait for server response
4. Update UI after success

The user sees the previous state until the response arrives.

**Optimistic approach**

1. Click Like
2. Update UI immediately
3. Send API request in background
4. Success: reconcile with server
5. Failure: rollback or reconcile and notify

The user sees immediate feedback while the request is pending.

# **2. Why the infographic's code is unsafe**

Original implementation:

```javascript
setLikes(likes + 1);

try {
  await likePost(postId);
} catch (error) {
  setLikes(likes - 1);
}
```

This works for a simple demonstration, but it has several production problems.

**Problem 1: Stale state**

If two clicks happen quickly, both handlers might read the same old `likes` value.

Use functional updates:

```javascript
setLikes((prev) => prev + 1);
```

**Problem 2: Incorrect rollback**

Imagine:

- Initial likes: 10
- User clicks twice.
- First request fails.
- Second request succeeds.

Blindly restoring an old snapshot can produce the wrong result.

**Problem 3: Duplicate requests**

Repeated clicks can send multiple requests unless the interaction is designed to handle them.

**Problem 4: Server and client divergence**

The server might return a different final count because another user also liked the post.

**Problem 5: Unmounting and stale responses**

A response may arrive after the component no longer represents that post.

These are exactly the issues senior engineers should consider.

# **3. Production implementation using TanStack Query**

For server-owned data, TanStack Query is a good choice because it provides optimistic mutation lifecycle callbacks.

Let's implement a Like button.

### **Step 1: API service**

Prefer an API that sets the desired state rather than blindly toggling it.

```typescript
// services/postService.ts

export async function updateLike(postId: string, liked: boolean) {
  const response = await fetch(`/api/posts/${postId}/like`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ liked }),
  });

  if (!response.ok) {
    throw new Error("Unable to update like");
  }

  return response.json();
}
```

Why `PUT` with the desired state?

- `liked: true` means the post should be liked.
- `liked: false` means the post should be unliked.
- Retrying the same request doesn't accidentally toggle the state back.

This is an idempotent operation, assuming the backend implements it accordingly.

### **Step 2: Optimistic mutation hook**

Assume our query cache contains:

```typescript
type Post = {
  id: string;
  likes: number;
  liked: boolean;
};
```

Implementation:

```typescript
// hooks/useUpdateLike.ts

function useUpdateLike(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (liked: boolean) => updateLike(postId, liked),

    onMutate: async (nextLiked) => {
      const queryKey = ["post", postId];

      // Prevent an older query response
      // from overwriting our optimistic update.
      await queryClient.cancelQueries({ queryKey });

      // Save previous server state.
      const previousPost = queryClient.getQueryData<Post>(queryKey);

      // Update UI immediately.
      queryClient.setQueryData<Post>(queryKey, (old) => {
        if (!old) return old;

        if (old.liked === nextLiked) return old;

        return {
          ...old,
          liked: nextLiked,
          likes: old.likes + (nextLiked ? 1 : -1),
        };
      });

      return { previousPost };
    },

    onError: (_error, _liked, context) => {
      // Restore previous state if request fails.
      if (context?.previousPost) {
        queryClient.setQueryData(["post", postId], context.previousPost);
      }
    },

    onSettled: () => {
      // Reconcile with authoritative server data.
      queryClient.invalidateQueries({
        queryKey: ["post", postId],
      });
    },
  });
}
```

### **Step 3: UI component**

```typescript
function LikeButton({ postId, post }) {
  const mutation = useUpdateLike(postId);

  const handleLike = () => {
    mutation.mutate(!post.liked);
  };

  return (
    <button
      disabled={mutation.isPending}
      onClick={handleLike}
    >
      {post.liked ? "❤️" : "🤍"}
      {" "}
      {post.likes}
    </button>
  );
}
```

Result

&#x20;The cache changes immediately, the UI updates, and the backend request happens in the background.

**Important limitation:** This snapshot rollback approach assumes only one mutation for this post is in flight at a time. Disabling the button helps within this component, but doesn't guarantee serialization across other components or tabs. For concurrent updates, use operation-specific rollback or reconciliation instead of blindly restoring an old snapshot.

# **4. Optimistic UI with React 19&#x20;**`useOptimistic`

React also provides a built-in hook for optimistic rendering.

This is particularly useful when you want a temporary UI representation while an asynchronous action is running.

```typescript
import { useOptimistic, useState } from "react";

function LikeButton({ initialLiked }) {
  const [liked, setLiked] = useState(initialLiked);

  const [optimisticLiked, setOptimisticLiked] =
    useOptimistic(liked);

  async function handleLike() {
    const nextLiked = !liked;

    setOptimisticLiked(nextLiked);

    try {
      await updateLike("post-101", nextLiked);
      setLiked(nextLiked);
    } catch {
      alert("Unable to update like");
    }
  }

  return (
    <button onClick={handleLike}>
      {optimisticLiked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}
```

Here, `useOptimistic` provides a temporary value during the Action. If the operation fails, the optimistic value falls back to the underlying state.

A production implementation should also prevent conflicting submissions and reconcile with the server's returned state.

**When to choose which?**

| Requirement                   | Recommended approach                    |
| ----------------------------- | --------------------------------------- |
| Simple temporary UI feedback  | `useOptimistic`                         |
| Shared server data            | TanStack Query                          |
| Cache updates and rollback    | TanStack Query                          |
| Complex concurrent mutations  | Operation-based reconciliation          |
| Offline-first synchronization | Dedicated persistence and sync strategy |

# **5. Five production scenarios senior developers must handle**

## **Scenario 1: Two rapid clicks**

Initial count: 10.

| Event        | Expected count |
| ------------ | -------------- |
| Initial      | 10             |
| First click  | 11             |
| Second click | 10             |

Possible solutions:

- Disable the button while the request is pending.
- Track the desired state rather than blindly incrementing.
- Serialize mutations for the same post.
- Use idempotent backend operations.

## **Scenario 2: Two users update the same record**

Imagine two users editing the same task.

- User A changes status to Completed.
- User B changes status to In Progress.
- Both submit their changes.

The client cannot independently guarantee the correct final state.

Use server-side concurrency control:

```http
PUT /api/tasks/101
If-Match: "version-5"
```

If the resource has changed, the server can reject the stale update with `412 Precondition Failed`.

The client then fetches the latest version and handles the conflict.

## **Scenario 3: Network disconnects**

Don't automatically treat every failed request as a confirmed server failure.

A timeout might mean:

- The server never received the request.
- The server processed it but the response was lost.
- The request is still being processed.

Recommended approach:

1. Display a pending or uncertain status.
2. Retry safely using an idempotency strategy.
3. Reconcile with the server.
4. Show a clear error if the operation cannot be confirmed.

## **Scenario 4: User navigates away**

If a component unmounts while a request is running:

- Avoid relying on component-local state to reconcile shared server data.
- Let the query cache or application-level mutation lifecycle manage the result.
- Use cancellation when appropriate.
- Prevent stale responses from overwriting data for another entity.

## **Scenario 5: Optimistic update succeeds but server returns different data**

Example:

Client optimistically displays 101 likes.

Server returns 102 likes because another user liked the post at the same time.

The server response should become authoritative. Reconcile the cache with the returned server data or refetch it.

# **6. How optimistic updates work for different features**

| Feature          | Optimistic action     | Failure strategy              |
| ---------------- | --------------------- | ----------------------------- |
| Like             | Increment/decrement   | Restore or reconcile          |
| Bookmark         | Toggle bookmark       | Restore previous status       |
| Add to cart      | Add item              | Remove failed item            |
| Complete task    | Change status         | Restore or reconcile          |
| Send message     | Show pending message  | Mark failed and offer retry   |
| Move Kanban card | Move card immediately | Restore position or reconcile |
| Edit profile     | Show updated fields   | Restore draft/server state    |

For messaging, I would use a message lifecycle:

**Message status**

Pending

1. Optimistically display message.
2. Send request with a unique client message ID.
3. Server acknowledges message.
4. Replace pending status with sent status.
5. On failure, show retry option without silently losing the message.

# **7. Testing checklist**

Before releasing an optimistic UI feature, verify:

- UI updates before the API response.
- Failed requests don't leave incorrect data.
- Multiple rapid clicks behave correctly.
- Duplicate requests are handled safely.
- Server responses reconcile optimistic values.
- Concurrent mutations don't overwrite newer changes.
- Network timeouts and offline scenarios are handled.
- Navigation during pending requests is safe.
- Retry behavior doesn't create duplicate operations.
- Accessible status feedback is provided.

# **8. Senior React interview questions**

Try these scenarios:

**Test your understanding**

**1. Why is restoring a previous cache snapshot dangerous when two optimistic mutations are running simultaneously?**

Hide answer

An older mutation can fail after a newer mutation succeeds. Restoring its entire snapshot can erase the newer successful change.

**2. Why is setting liked=true safer than calling a toggle endpoint when retrying a request?**

Hide answer

Setting a desired state is idempotent. Repeating it preserves the intended result, whereas repeating a toggle can reverse it.

**3. What happens if an API request succeeds but the response is lost due to a network timeout?**

Hide answer

The client cannot assume failure. It should use idempotency and reconciliation to determine whether the server processed the operation.

**4. Does useOptimistic replace TanStack Query?**

Hide answer

No. useOptimistic provides temporary React UI state. TanStack Query manages shared server-state caching, fetching and synchronization.

**5. How would you handle two users editing the same task simultaneously?**

Hide answer

Use server-side versioning or ETags with conditional writes, then handle conflicts by fetching the latest data and resolving the changes.

## **Final interview takeaway**

"Optimistic UI improves perceived performance by updating the client immediately while an asynchronous operation is pending. In production, I use optimistic updates with clear rollback or reconciliation strategies, protect against duplicate operations, handle concurrent mutations and ensure the server remains the authoritative source of truth."

**Remember:** Optimistic UI is not about assuming the server will succeed. It's about providing immediate feedback while designing carefully for the possibility that it won't.
