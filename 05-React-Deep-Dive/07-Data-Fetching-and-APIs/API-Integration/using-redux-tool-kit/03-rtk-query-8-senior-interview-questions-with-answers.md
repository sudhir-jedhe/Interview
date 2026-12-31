# **RTK Query – 8 senior interview questions with answers**

## **1. What happens if a mutation fails? Will RTK Query invalidate the cache?**

**It depends on how **`invalidatesTags`** is configured.**

If you invalidate tags unconditionally:

```javascript
invalidatesTags: ['Customer']
```

RTK Query invalidates the tag when the mutation settles, including when it fails.

If you want invalidation only after success:

```javascript
invalidatesTags: (result, error, arg) =>
  result ? [{ type: 'Customer', id: arg.customerId }] : []
```

In this case:

- Mutation succeeds → cache is invalidated.
- Mutation fails → cache is not invalidated.

**Senior-level point:** Use conditional invalidation when a failed mutation has not changed server data. If the server may have partially committed a change despite returning an error, you may need reconciliation or a refetch.

## **2. Difference between **`providesTags`** and **`invalidatesTags`

| `providesTags`                                | `invalidatesTags`                            |
| --------------------------------------------- | -------------------------------------------- |
| Used mainly by queries                        | Used mainly by mutations                     |
| Associates cached query data with tags        | Marks matching cached data as stale          |
| Helps RTK Query identify affected queries     | Triggers refetch for affected active queries |
| Example: customer query provides Customer:101 | Update mutation invalidates Customer:101     |

Example:

```javascript
getCustomer: builder.query({
  query: (id) => `/customers/${id}`,
  providesTags: (result, error, id) => [
    { type: 'Customer', id },
  ],
}),

updateCustomer: builder.mutation({
  query: ({ id, ...body }) => ({
    url: `/customers/${id}`,
    method: 'PUT',
    body,
  }),
  invalidatesTags: (result, error, { id }) =>
    result ? [{ type: 'Customer', id }] : [],
}),
```

## **3. Difference between general tags and ID-specific tags**

**General tag:**

```javascript
providesTags: ['Customer']
```

This associates the query with the general Customer tag.

Invalidating it:

```javascript
invalidatesTags: ['Customer']
```

can invalidate all queries providing that tag, including queries with specific Customer IDs.

**ID-specific tag:**

```javascript
providesTags: (result, error, id) => [
  { type: 'Customer', id },
]
```

Invalidating:

```javascript
invalidatesTags: [{ type: 'Customer', id: 101 }]
```

targets queries providing `Customer:101`, rather than unrelated customer IDs.

| Customer ID | General tag | ID-specific tag |
| ----------- | ----------- | --------------- |
| 101         | Customer    | Customer:101    |
| 102         | Customer    | Customer:102    |
| 103         | Customer    | Customer:103    |

For banking applications, ID-specific tags usually provide better cache precision.

## **4. How do you update cached data without making another API request?**

Use `updateQueryData`.

```javascript
dispatch(
  customerApi.util.updateQueryData(
    'getCustomer',
    101,
    (draft) => {
      draft.nickname = 'Primary Account';
    }
  )
);
```

This directly modifies the existing cached result using an Immer draft.

It does not make an HTTP request.

Use this when:

- You already know the updated data.
- You want an immediate UI update.
- You want to avoid unnecessary refetching.

## **5. What is **`updateQueryData`** and when would you use it?**

`updateQueryData` is an RTK Query utility that updates an existing endpoint's cached data.

Its arguments are:

```javascript
updateQueryData(endpointName, queryArg, updateRecipe)
```

Example:

```javascript
dispatch(
  customerApi.util.updateQueryData(
    'getCustomer',
    101,
    (draft) => {
      draft.name = 'Updated Customer';
    }
  )
);
```

Important distinction:

- `updateQueryData`: updates an existing cache entry.
- `upsertQueryData`: creates or replaces a cache entry.
- `invalidateTags`: marks matching cache entries stale and causes active queries to refetch.

If the cache entry does not exist, `updateQueryData` does not create it.

## **6. How do you implement optimistic updates with **`onQueryStarted`**?**

An optimistic update means updating the UI **before the backend confirms the change**.

The flow is:

1. User changes the nickname.
2. Update the Redux cache immediately.
3. Send the API request.
4. If successful, keep the updated value.
5. If failed, roll back the cache using `undo()`.

Example:

```javascript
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
    // Update UI immediately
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
      // Wait for backend response
      await queryFulfilled;
    } catch (error) {
      // Roll back if API fails
      patchResult.undo();
    }
  },
}),
```

This is the core optimistic update pattern.

## **7. What happens when a query is inactive during tag invalidation?**

Suppose Customer Profile, Account Summary and Transaction Dashboard all previously fetched customer data.

Now:

- Customer Profile is unmounted.
- Account Summary remains mounted.
- A mutation invalidates the Customer tag.

RTK Query behaves differently depending on subscription status:

| Query status                  | Behavior                               |
| ----------------------------- | -------------------------------------- |
| Active query                  | Automatically refetched                |
| Inactive query still in cache | Cache entry is invalidated and removed |
| No cached entry               | Nothing to invalidate                  |

When the inactive component mounts again, it fetches fresh data.

This is important: RTK Query does not need to make unnecessary network calls for components that are not currently subscribed.

## **8. How would you synchronize data across multiple browser tabs?**

Each browser tab normally has its own Redux store and RTK Query cache.

Therefore, updating data in Tab A does not automatically update Tab B.

I would use the browser's `BroadcastChannel` API to notify other tabs that data has changed.

**Tab A – After successful mutation**

```javascript
const channel = new BroadcastChannel('banking-cache');

channel.postMessage({
  type: 'CUSTOMER_UPDATED',
  customerId: 101,
});
```

**Tab B – Listen for the update**

```javascript
const channel = new BroadcastChannel('banking-cache');

channel.onmessage = (event) => {
  if (event.data.type === 'CUSTOMER_UPDATED') {
    store.dispatch(
      customerApi.util.invalidateTags([
        {
          type: 'Customer',
          id: event.data.customerId,
        },
      ])
    );
  }
};
```

In production:

- Create and close the channel in a managed lifecycle.
- Validate message types and IDs.
- Broadcast only invalidation metadata, not account balances, tokens or sensitive customer data.
- Use a fallback such as the `storage` event where BroadcastChannel is unavailable.
- The backend remains the source of truth.

**Interview point:** BroadcastChannel communicates cache-change notifications. It does not share the Redux store itself.

