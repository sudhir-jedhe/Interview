# Solution 3: Using React Query

## **Solution 3: Using React Query**

For larger banking applications, a server-state library such as TanStack Query can help manage caching, request lifecycles and stale data.

## **Interview comparison**

| Approach           | Cancels API?                                   | Prevents stale update?           |
| ------------------ | ---------------------------------------------- | -------------------------------- |
| Changing React key | No                                             | No                               |
| AbortController    | Yes, where supported                           | Yes                              |
| Cleanup flag       | No                                             | Yes                              |
| React Query        | Depends on query cancellation and signal usage | Yes, with correct query handling |

## **Senior React Developer – Important follow-up**

**Interviewer:** What if the old API request completes just before the cleanup function executes?

**Answer:** JavaScript executes synchronously between asynchronous callbacks. If the old response has already completed and updated the old component before cleanup, that update belongs to the old component instance. React does not transfer its state into the new keyed instance.

The important protection is to ensure that stale responses cannot overwrite the new customer's data.

Interview takeaway

**Changing a key resets component identity and state, not external asynchronous operations. Use **`AbortController`** for request cancellation and cleanup logic to prevent stale responses.**
