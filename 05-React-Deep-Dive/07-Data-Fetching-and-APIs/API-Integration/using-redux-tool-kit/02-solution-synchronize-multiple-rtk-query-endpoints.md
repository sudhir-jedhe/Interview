# **Solution: Synchronize multiple RTK Query endpoints using tags**

The best solution is to use a **shared customer tag** across all three query endpoints.

When the customer profile is updated successfully, the mutation invalidates that customer tag. RTK Query then automatically refetches every active query that provides the same tag.

## **1. Understand the scenario**

We have three different API endpoints:

| Component             | API endpoint                     | Data                  |
| --------------------- | -------------------------------- | --------------------- |
| Customer Profile      | `/customers/101`                 | Name, email, phone    |
| Account Summary       | `/customers/101/account-summary` | Account information   |
| Transaction Dashboard | `/customers/101/transactions`    | Customer transactions |

Although the endpoints are different, all three depend on the same customer.

Therefore, we can use a common tag:

```javascript
{ type: 'Customer', id: 101 }
```

**Update Customer Mutation**

PUT /customers/101

**Invalidates Customer:101**

**Profile**

Refetch

**Account**

Refetch

**Transactions**

Refetch

## **2. Complete RTK Query implementation**

### **Step 1: Define the API endpoints**

```javascript
// customerApi.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.example.com',
    credentials: 'include',
  }),

  tagTypes: ['Customer'],

  endpoints: (builder) => ({

    // Customer Profile
    getCustomer: builder.query({
      query: (customerId) => `/customers/${customerId}`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Account Summary
    getAccountSummary: builder.query({
      query: (customerId) =>
        `/customers/${customerId}/account-summary`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Transaction Dashboard
    getTransactions: builder.query({
      query: (customerId) =>
        `/customers/${customerId}/transactions`,

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    // Update Customer Profile
    updateCustomer: builder.mutation({
      query: ({ customerId, ...body }) => ({
        url: `/customers/${customerId}`,
        method: 'PUT',
        body,
      }),

      invalidatesTags: (result, error, { customerId }) =>
        result
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useGetAccountSummaryQuery,
  useGetTransactionsQuery,
  useUpdateCustomerMutation,
} = customerApi;
```

### **Step 2: Use the queries in separate components**

**Customer Profile**

```javascript
function CustomerProfile({ customerId }) {
  const { data, isLoading } = useGetCustomerQuery(customerId);

  if (isLoading) return <p>Loading profile...</p>;

  return <h2>{data?.name}</h2>;
}
```

**Account Summary**

```javascript
function AccountSummary({ customerId }) {
  const { data, isLoading } =
    useGetAccountSummaryQuery(customerId);

  if (isLoading) return <p>Loading account...</p>;

  return <h2>Balance: {data?.balance}</h2>;
}
```

**Transaction Dashboard**

```javascript
function TransactionDashboard({ customerId }) {
  const { data, isLoading } =
    useGetTransactionsQuery(customerId);

  if (isLoading) return <p>Loading transactions...</p>;

  return (
    <ul>
      {data?.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Step 3: Update the customer**

```javascript
function EditCustomer({ customerId }) {
  const [updateCustomer, { isLoading }] =
    useUpdateCustomerMutation();

  const handleUpdate = async () => {
    try {
      await updateCustomer({
        customerId,
        name: 'Sudhir',
        email: 'sudhir@example.com',
      }).unwrap();

      console.log('Customer updated successfully');
    } catch (error) {
      console.error('Customer update failed', error);
    }
  };

  return (
    <button disabled={isLoading} onClick={handleUpdate}>
      Update Customer
    </button>
  );
}
```

## **3. What happens internally?**

Suppose all three components subscribe to customer ID `101`.

| Step | Action                                  | Result                       |
| ---- | --------------------------------------- | ---------------------------- |
| 1    | Profile query executes                  | Provides `Customer:101`      |
| 2    | Account query executes                  | Provides `Customer:101`      |
| 3    | Transaction query executes              | Provides `Customer:101`      |
| 4    | Update mutation succeeds                | Invalidates `Customer:101`   |
| 5    | RTK Query checks affected cache entries | Finds all three queries      |
| 6    | Active queries refetch                  | All three receive fresh data |

Key concept

`providesTags` connects query results to tags. `invalidatesTags` tells RTK Query which cached query results are no longer trustworthy.

One important detail: **active subscriptions are automatically refetched.** Inactive cache entries are invalidated and can be fetched again when subscribed to.

## **4. Senior-level optimization: Avoid unnecessary API calls**

There is one architectural consideration.

If updating the customer's name only affects the Profile and Account Summary, refetching Transactions may be unnecessary.

You can use more granular tags:

```javascript
tagTypes: ['Customer', 'Account', 'Transaction'],
```

For example:

```javascript
getCustomer: builder.query({
  query: (id) => `/customers/${id}`,
  providesTags: (result, error, id) => [
    { type: 'Customer', id },
  ],
}),

getAccountSummary: builder.query({
  query: (id) => `/customers/${id}/account-summary`,
  providesTags: (result, error, id) => [
    { type: 'Account', id },
    { type: 'Customer', id },
  ],
}),

getTransactions: builder.query({
  query: (id) => `/customers/${id}/transactions`,
  providesTags: (result, error, id) => [
    { type: 'Transaction', id },
  ],
}),
```

Now the profile update can invalidate only:

```javascript
invalidatesTags: (result, error, { customerId }) =>
  result
    ? [
        { type: 'Customer', id: customerId },
        { type: 'Account', id: customerId },
      ]
    : [],
```

This avoids refetching the transaction history when it has not changed.

## **5. Interview questions to prepare**

1. What happens if a mutation fails? Will RTK Query invalidate the cache?
2. What is the difference between `providesTags` and `invalidatesTags`?
3. What is the difference between general tags and ID-specific tags?
4. How do you update cached data without making another API request?
5. What is `updateQueryData` and when would you use it?
6. How do you implement optimistic updates with `onQueryStarted`?
7. What happens when a query is inactive during tag invalidation?
8. How would you synchronize data across multiple browser tabs?

**Next challenge:** A customer updates their account nickname. The UI must update instantly without waiting for the API response. If the API fails, the UI must restore the previous nickname.

How would you implement this using RTK Query's `onQueryStarted`, `updateQueryData`, and `undo()`?

