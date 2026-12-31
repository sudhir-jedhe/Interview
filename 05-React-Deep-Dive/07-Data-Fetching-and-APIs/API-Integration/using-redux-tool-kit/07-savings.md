# **Savings**

Nickname · Version 2

**User A:** Update successful.

**User B:** Update rejected because the profile changed.

No silent overwrite occurs.

## **6. Important senior-level considerations**

### **A. Should we use optimistic updates here?**

For concurrent multi-user profile updates, I would be cautious.

Optimistic updates are useful for responsiveness, but they can temporarily display a value that the backend rejects.

If using `updateQueryData`, retain the original ETag and handle rollback carefully.

### **B. What if two mutations happen from the same browser?**

Two updates from the same browser can also race.

For example:

```plaintext
Request A → Savings
Request B → Emergency Fund
```

Both might carry the same ETag.

The backend should accept at most one update. The other should receive 412.

The frontend should not assume request completion order determines the final database state.

### **C. What if the customer changes multiple fields?**

Use field-level conflict resolution only when the business requirements permit it.

For example:

- User A changes nickname.
- User B changes phone number.

These changes might be safely merged if the backend tracks field-level versions or validates changed fields independently.

But if both change the same field, the application needs a defined conflict policy.

### **D. What about retries?**

Never automatically retry a stale conditional update with a new ETag without checking the latest data.

That could silently overwrite another user's changes.

For ambiguous network failures, reconcile by fetching the latest server state and, where necessary, using an idempotency key or operation identifier.

## **7. Interview-ready answer**

> I would implement optimistic concurrency control at the backend using ETags and the HTTP If-Match header.
>
> Whenever the frontend fetches a customer profile, the backend returns an ETag representing the current version.
>
> Every update includes that ETag in its If-Match header. The backend performs an atomic conditional update. If the version matches, it updates the record and generates a new ETag. Otherwise, it returns HTTP 412 Precondition Failed.
>
> On the frontend, I would use RTK Query to manage the cache. On successful updates, I synchronize the cache with the server response. On a conflict, I invalidate the customer cache, refetch the latest profile and ask the user to resolve the conflict rather than silently overwriting another user's changes.
>
> This prevents lost updates and ensures the backend remains the source of truth.

## **8. Test yourself: Next advanced scenario**

**Scenario: Two users update different fields of the same customer profile.**

- User A changes the nickname to `Savings`.
- User B changes the email address.
- Both read version 1.
- User A updates successfully, creating version 2.
- User B receives HTTP 412 because their version 1 is stale.

However, User B's email change does not conflict with User A's nickname change.

**Question:** How would you design field-level conflict resolution so that both updates can succeed without losing either user's changes, while still preventing conflicting updates to the same field?

This tests field-level versioning, PATCH semantics, merge strategies and database concurrency control.

