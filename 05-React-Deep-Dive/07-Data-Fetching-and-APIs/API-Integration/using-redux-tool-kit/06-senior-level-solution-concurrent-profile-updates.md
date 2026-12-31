# **Senior-level solution: Concurrent profile updates using optimistic concurrency control**

This is a classic **lost update problem** in distributed systems.

Both users read the same profile version, modify it independently, and submit updates. Without concurrency control, the last database write wins, potentially overwriting another user's changes.

For a banking application, I would solve this using:

1. Optimistic concurrency control on the backend.
2. ETags or version numbers.
3. Conditional HTTP updates using `If-Match`.
4. RTK Query cache synchronization.
5. Conflict handling when the profile has changed.

## **1. Understand the problem**

Initially, the backend stores:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "version": 1
}
```

Both users read version 1.

**User A**

Reads version 1.

Changes nickname to `Savings`.

**User B**

Reads version 1.

Changes nickname to `Emergency Fund`.

**Both submit updates**

**Backend concurrency validation**

- User A: version 1 matches → accepted.
- Database version becomes 2.
- User B: expected version 1, actual version 2 → rejected.

  409 Conflict / 412 Precondition Failed

The important rule:

**An update must only succeed if the record has not changed since the user read it.**

## **2. Backend solution: Version-based optimistic concurrency**

The backend should maintain a version number for every customer profile.

Example database record:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "version": 1
}
```

When User A submits:

```http
PATCH /customers/101
Content-Type: application/json
```

```json
{
  "nickname": "Savings",
  "version": 1
}
```

The backend executes an atomic conditional update:

```sql
UPDATE customer
SET nickname = 'Savings',
    version = version + 1
WHERE customer_id = 101
  AND version = 1;
```

If one row is updated, the operation succeeds.

If zero rows are updated, another user has already modified the record.

The backend returns:

```http
200 OK
```

```json
{
  "customerId": 101,
  "nickname": "Savings",
  "version": 2
}
```

User B submits their update with version 1:

```sql
UPDATE customer
SET nickname = 'Emergency Fund',
    version = version + 1
WHERE customer_id = 101
  AND version = 1;
```

No rows are updated because the current version is 2.

The backend returns a conflict response.

```http
409 Conflict
```

```json
{
  "message": "Customer profile was modified by another user.",
  "currentData": {
    "customerId": 101,
    "nickname": "Savings",
    "version": 2
  }
}
```

This database condition must be atomic. A separate read followed by an unconditional write would still have a race condition.

## **3. Alternative: ETags and If-Match**

HTTP provides another standard mechanism for optimistic concurrency.

Instead of sending a version number in the request body, the server returns an ETag when the profile is fetched.

**GET request**

```http
GET /customers/101
```

**Response**

```http
200 OK
ETag: "customer-101-v1"
```

```json
{
  "customerId": 101,
  "nickname": "My Account"
}
```

The frontend stores the ETag.

When updating:

```http
PATCH /customers/101
If-Match: "customer-101-v1"
Content-Type: application/json
```

```json
{
  "nickname": "Savings"
}
```

If the ETag still matches, the server updates the profile and returns a new ETag:

```http
200 OK
ETag: "customer-101-v2"
```

If another user has already changed the profile, the server returns:

```http
412 Precondition Failed
```

Important

- Version numbers: application-level concurrency control.
- ETags + `If-Match`: HTTP conditional request mechanism.
- Both can solve the same lost-update problem.
- The backend must validate the condition atomically.

For this implementation, I would choose ETags with `If-Match` because they provide a standard HTTP mechanism.

## **4. RTK Query implementation**

Now let's connect backend concurrency control with the frontend cache.

### **Step 1: Configure the API**

```javascript
// customerApi.js

import {
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';

export const customerApi = createApi({
  reducerPath: 'customerApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
  }),

  tagTypes: ['Customer'],

  endpoints: (builder) => ({

    getCustomer: builder.query({
      query: (customerId) => ({
        url: `/customers/${customerId}`,
      }),

      transformResponse: (response, meta) => ({
        ...response,
        etag: meta?.response?.headers.get('ETag'),
      }),

      providesTags: (result, error, customerId) => [
        { type: 'Customer', id: customerId },
      ],
    }),

    updateNickname: builder.mutation({
      query: ({ customerId, nickname, etag }) => ({
        url: `/customers/${customerId}`,
        method: 'PATCH',

        headers: {
          'If-Match': etag,
        },

        body: {
          nickname,
        },
      }),

      invalidatesTags: (result, error, { customerId }) =>
        result || error?.status === 412
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useUpdateNicknameMutation,
} = customerApi;
```

The important part is:

```javascript
headers: {
  'If-Match': etag,
}
```

Every update carries the version the user originally read.

Also, if the backend returns an ETag header on a cross-origin request, configure CORS to expose it:

```http
Access-Control-Expose-Headers: ETag
```

### **Step 2: React component**

```javascript
import {
  useGetCustomerQuery,
  useUpdateNicknameMutation,
} from './customerApi';

function CustomerProfile({ customerId }) {
  const {
    data: customer,
    isLoading,
    isFetching,
  } = useGetCustomerQuery(customerId);

  const [updateNickname, { isLoading: isUpdating }] =
    useUpdateNicknameMutation();

  const handleUpdate = async (nickname) => {
    try {
      await updateNickname({
        customerId,
        nickname,
        etag: customer.etag,
      }).unwrap();

      console.log('Nickname updated successfully');
    } catch (error) {
      if (error.status === 412) {
        alert(
          'This profile was updated by another user. Latest data is being loaded.'
        );
      } else {
        alert('Unable to update nickname.');
      }
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h3>{customer?.nickname}</h3>

      <button
        disabled={isUpdating || isFetching}
        onClick={() => handleUpdate('Savings')}
      >
        Update nickname
      </button>
    </div>
  );
}
```

### **Step 3: Handle a conflict**

When the server returns 412:

1. Do not blindly retry the same update with the old ETag.
2. Fetch the latest customer profile.
3. Show the latest value to the user.
4. Explain that another user modified the profile.
5. Let the user decide whether to apply their change again.

RTK Query's `invalidatesTags` can automatically refetch active queries after a 412 response.

The new query response updates the cache with the authoritative server value and latest ETag.

## **5. What happens in our two-user scenario?**

Let's walk through the complete execution.

| Step | User A             | User B                                     |
| ---- | ------------------ | ------------------------------------------ |
| 1    | Reads version 1    | Reads version 1                            |
| 2    | Changes to Savings | Changes to Emergency Fund                  |
| 3    | Sends If-Match v1  | Sends If-Match v1                          |
| 4    | Backend accepts    | Backend rejects                            |
| 5    | Backend returns v2 | Backend returns 412                        |
| 6    | RTK cache updated  | Latest profile refetched                   |
| 7    | Displays Savings   | Displays Savings and conflict notification |

**Final authoritative backend state**

