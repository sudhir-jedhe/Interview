# **Senior-level solution: Handling ambiguous API outcomes**

The key concept is **a timeout does not mean the backend operation failed**.

In this scenario, the backend successfully updated the customer's nickname, but the response was lost.

The frontend cannot distinguish between:

1. The backend never processed the request.
2. The backend processed the request, but the response was lost.
3. The backend is still processing the request.

This is called an **ambiguous outcome** in distributed systems.

For a banking application, I would not immediately assume failure and permanently roll back the optimistic update.

## **1. Recommended solution architecture**

I would use four mechanisms:

1. **Idempotency key** – prevent duplicate updates during retries.
2. **Reconciliation API** – check the actual server state.
3. **Request status tracking** – distinguish confirmed success from unknown outcome.
4. **Controlled retry** – retry safely using the same idempotency key.

**Customer updates nickname**

**Optimistically update UI + send PATCH**

**Request times out**

Outcome unknown — do not assume failure

**Reconcile with backend**

**New nickname found**

Confirmed

**Old nickname found**

Retry safely

## **2. Step-by-step implementation**

### **Step 1: Generate an idempotency key**

Generate a unique key for the user's logical update operation.

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the PATCH request:

```javascript
await api.patch(
  `/accounts/${accountId}/nickname`,
  { nickname },
  {
    headers: {
      'Idempotency-Key': idempotencyKey,
    },
  }
);
```

The backend must store the idempotency key and its result.

If the same request is retried with the same key, the backend should return the original result rather than applying the operation again.

**Important:** Idempotency must be implemented and enforced by the backend. Sending the header alone does not guarantee it.

### **Step 2: Introduce an outcome status**

Instead of treating every rejected request as a confirmed failure, maintain these states:

| Status        | Meaning                                       |
| ------------- | --------------------------------------------- |
| `idle`        | No update running                             |
| `pending`     | Request is being processed                    |
| `succeeded`   | Backend confirmed success                     |
| `failed`      | Backend definitively rejected the operation   |
| `unknown`     | Timeout or connection loss; outcome not known |
| `reconciling` | Checking the authoritative backend state      |

For a timeout, show:

> Your nickname update is being verified. Please wait.

Do not immediately show "Update failed."

### **Step 3: Reconcile with the backend**

After a timeout, call an authoritative endpoint:

```http
GET /accounts/101
```

Suppose the backend returns:

```json
{
  "accountId": 101,
  "nickname": "Emergency Savings",
  "version": 8
}
```

Compare the server response with the requested nickname.

- New nickname found → confirm success.
- Old nickname found → retry using the same idempotency key, if the backend confirms the original operation was not applied.
- Operation still processing or status uncertain → continue checking or show an unresolved status.

A simple GET comparison alone is not always sufficient. Another user or process could have changed the nickname in the meantime. An operation-status endpoint is stronger:

```http
GET /operations/{idempotencyKey}
```

Possible responses:

```plaintext
PROCESSING
SUCCEEDED
FAILED
NOT_FOUND
```

The backend should retain operation records long enough to support reliable reconciliation.

## **3. RTK Query implementation**

Here is a simplified implementation demonstrating the approach.

```javascript
updateNickname: builder.mutation({
  query: ({ accountId, nickname, idempotencyKey }) => ({
    url: `/accounts/${accountId}/nickname`,
    method: 'PATCH',
    body: { nickname },
    headers: {
      'Idempotency-Key': idempotencyKey,
    },
  }),

  async onQueryStarted(
    { accountId, nickname, idempotencyKey },
    { dispatch, queryFulfilled }
  ) {
    const patchResult = dispatch(
      customerApi.util.updateQueryData(
        'getAccount',
        accountId,
        (draft) => {
          draft.nickname = nickname;
        }
      )
    );

    try {
      await queryFulfilled;

      // Backend confirmed success.
      // Keep the optimistic value.
    } catch (error) {
      const isAmbiguous =
        !error.error?.status ||
        error.error?.status === 'TIMEOUT_ERROR' ||
        error.error?.status === 'FETCH_ERROR';

      if (isAmbiguous) {
        // Do not immediately undo.
        // Reconcile with the backend.
        dispatch(
          customerApi.endpoints.getAccount.initiate(
            accountId,
            { subscribe: false, forceRefetch: true }
          )
        );
      } else {
        // Only roll back when failure is definitive.
        patchResult.undo();
      }
    }
  },
}),
```

This is a starting point, not a complete reconciliation implementation. The dispatched query must be awaited and its result checked before deciding whether to keep or roll back the optimistic value. Also, RTK Query's error shape varies by base query, so classify timeout and network failures according to the actual `baseQuery` being used.

## **4. Better reconciliation logic**

I would separate the reconciliation process into its own function.

```javascript
async function reconcileNickname({
  accountId,
  nickname,
  idempotencyKey,
  dispatch,
}) {
  try {
    // Check the status of the original operation.
    const operation = await dispatch(
      customerApi.endpoints.getOperationStatus.initiate(
        idempotencyKey,
        { subscribe: false, forceRefetch: true }
      )
    ).unwrap();

    if (operation.status === 'SUCCEEDED') {
      dispatch(
        customerApi.util.invalidateTags([
          { type: 'Account', id: accountId },
        ])
      );

      return 'succeeded';
    }

    if (operation.status === 'FAILED') {
      dispatch(
        customerApi.util.invalidateTags([
          { type: 'Account', id: accountId },
        ])
      );

      return 'failed';
    }

    return 'unknown';
  } catch {
    // Even reconciliation failed.
    // Do not assume the original operation failed.
    return 'unknown';
  }
}
```

The `getOperationStatus` endpoint would be defined in the API slice:

```javascript
getOperationStatus: builder.query({
  query: (idempotencyKey) =>
    `/operations/${idempotencyKey}`,
}),
```

The application can poll while the operation remains `PROCESSING`, with a bounded retry policy and backoff.

If the backend definitively confirms that the operation failed, restore the previous UI state. If it confirms success, refresh the account cache.

## **5. Important production considerations**

| Concern                              | Solution                                             |
| ------------------------------------ | ---------------------------------------------------- |
| Duplicate PATCH requests             | Backend idempotency key                              |
| Lost HTTP response                   | Operation-status reconciliation                      |
| Backend still processing             | Poll with bounded backoff                            |
| Another update happens concurrently  | Version number / ETag                                |
| Reconciliation API unavailable       | Preserve unknown state and retry later               |
| Browser refreshes                    | Persist operation ID and pending status if necessary |
| Multiple components display nickname | Update or invalidate shared account cache            |

### **One more senior-level concept: Optimistic concurrency**

The backend can use version numbers to prevent lost updates.

For example:

```http
PATCH /accounts/101/nickname
If-Match: "version-7"
Idempotency-Key: abc-123
```

The backend updates only if the current version is still 7. Otherwise, it returns `412 Precondition Failed`.

This prevents one update from silently overwriting another.

## **6. Final interview answer**

> I would not treat a network timeout as a definitive failure because the backend might have successfully committed the update while the response was lost.
>
> I would generate an idempotency key for each logical update and send it with the PATCH request. If the request times out, I would move the operation into an UNKNOWN state rather than immediately rolling back the optimistic UI.
>
> I would then call an operation-status endpoint to determine whether the backend processed the request. If successful, I would confirm the optimistic update and synchronize the RTK Query cache. If definitively failed, I would roll back. If the outcome remains unknown, I would continue reconciliation or allow a safe retry using the same idempotency key.
>
> I would also use version numbers or ETags to protect against concurrent updates.

Key senior-level concept

**A timeout is a communication failure, not proof of a transaction failure.**

## **Next banking interview scenario**

**Scenario: Two users update the same customer profile simultaneously.**

- User A changes the nickname to `Savings`.
- User B changes it to `Emergency Fund`.
- Both read the original version of the profile.
- Both submit updates almost simultaneously.
- User A receives success, followed by User B.
- The frontend displays User A's value, but the backend contains User B's value.

**How would you solve this using optimistic concurrency control, ETags, version numbers, and RTK Query cache synchronization?**

