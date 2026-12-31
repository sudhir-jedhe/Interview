# **Next challenge: Optimistic nickname update with rollback**

Recommended implementation

Imagine the account currently displays:

```plaintext
Account nickname: Savings Account
```

The customer changes it to:

```plaintext
Account nickname: Emergency Savings
```

We want the UI to show the new nickname immediately.

### **Step 1: Define the query and mutation**

```javascript
// customerApi.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),

  tagTypes: ['Account'],

  endpoints: (builder) => ({
    getAccount: builder.query({
      query: (accountId) => `/accounts/${accountId}`,

      providesTags: (result, error, accountId) => [
        { type: 'Account', id: accountId },
      ],
    }),

    updateNickname: builder.mutation({
      query: ({ accountId, nickname }) => ({
        url: `/accounts/${accountId}/nickname`,
        method: 'PATCH',
        body: { nickname },
      }),

      async onQueryStarted(
        { accountId, nickname },
        { dispatch, queryFulfilled }
      ) {
        // 1. Optimistically update the existing cache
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
          // 2. Wait for the server response
          const { data } = await queryFulfilled;

          // 3. Apply the server-confirmed value if it differs
          if (data?.nickname !== undefined) {
            dispatch(
              customerApi.util.updateQueryData(
                'getAccount',
                accountId,
                (draft) => {
                  draft.nickname = data.nickname;
                }
              )
            );
          }
        } catch (error) {
          // 4. Restore the previous value
          patchResult.undo();

          console.error('Nickname update failed', error);
        }
      },
    }),
  }),
});

export const {
  useGetAccountQuery,
  useUpdateNicknameMutation,
} = customerApi;
```

### **Step 2: React component**

```javascript
function AccountNickname({ accountId }) {
  const { data: account } = useGetAccountQuery(accountId);

  const [updateNickname, { isLoading }] =
    useUpdateNicknameMutation();

  const handleUpdate = async () => {
    try {
      await updateNickname({
        accountId,
        nickname: 'Emergency Savings',
      }).unwrap();

    } catch (error) {
      alert('Unable to update nickname. Previous value restored.');
    }
  };

  return (
    <div>
      <h3>Account: {account?.nickname}</h3>

      <button
        onClick={handleUpdate}
        disabled={isLoading}
      >
        Update Nickname
      </button>
    </div>
  );
}
```

### **Step 3: Understand the execution flow**

1. **User clicks Update**

   Customer enters Emergency Savings.
2. **Optimistic cache update**

   UI immediately displays Emergency Savings.
3. **API request**

   PATCH request goes to the backend.
4. **API succeeds**

   Keep the new nickname and accept the server-confirmed value.

   Success
5. **API fails**

   Execute `patchResult.undo()` and restore Savings Account.

   Rollback

### **Step 4: Important senior-level consideration — concurrent updates**

Suppose two nickname updates happen almost simultaneously:

```plaintext
Request A → Emergency Savings
Request B → Retirement Savings
```

If Request A fails after Request B has already updated the cache, blindly calling `undo()` can potentially revert changes made by Request B.

For concurrent mutations affecting the same entity, consider:

- Serialize updates per account.
- Use server-side version numbers or optimistic concurrency control.
- On rollback conflicts, invalidate the account tag and refetch authoritative data.
- Use an entity version or ETag to prevent lost updates.

For banking applications, the backend must validate authorization and concurrency. Optimistic UI updates must never be treated as confirmation that a financial operation succeeded.

## **5. Interview-ready answer**

> I would implement optimistic updates using RTK Query's `onQueryStarted` lifecycle.
>
> First, I would use `updateQueryData` to immediately update the existing account cache. Then I would await `queryFulfilled` to check the API result.
>
> If the request succeeds, I retain the updated value and reconcile it with the server response. If it fails, I use the patch result's `undo()` method to restore the previous cache state.
>
> For concurrent updates, I would additionally consider request ordering, server-side versioning and cache reconciliation to avoid rolling back newer changes.

**Remember these three APIs:**

| API               | Purpose                              |
| ----------------- | ------------------------------------ |
| `onQueryStarted`  | Runs when a query or mutation starts |
| `updateQueryData` | Updates an existing cached response  |
| `undo()`          | Reverts an optimistic cache patch    |

## **Next senior-level interview question**

**Scenario: Optimistic update succeeds in the UI, but the backend times out.**

The customer changes their account nickname. Your frontend sends the PATCH request. The backend successfully updates the database, but the response is lost due to a network timeout.

Your frontend interprets this as a failure and calls `undo()`.

Now:

- Backend has the new nickname.
- Frontend displays the old nickname.
- Customer refreshes the page and sees the new nickname.

**How would you handle this ambiguous API outcome without incorrectly assuming that every timeout means the backend operation failed?**

