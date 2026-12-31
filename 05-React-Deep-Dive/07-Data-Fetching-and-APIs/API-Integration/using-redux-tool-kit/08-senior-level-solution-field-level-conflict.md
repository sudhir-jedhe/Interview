# **Senior-level solution: Field-level conflict resolution**

I would solve this using **field-level optimistic concurrency control**, combined with PATCH semantics and atomic database updates.

The key idea is:

**Do not reject an entire customer profile update just because one field changed. Reject only when the specific field being modified has changed since the user read it.**

However, this must be designed carefully to avoid lost updates and inconsistent data.

## **1. Understand the scenario**

Initially, the database contains:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "email": "old@example.com",
  "nicknameVersion": 1,
  "emailVersion": 1
}
```

Both users read the same profile.

**User A**

Changes nickname to `Savings`.

Expected nickname version: 1

**User B**

Changes email to `new@example.com`.

Expected email version: 1

Both submit updates

**Backend field-level validation**

- User A: nickname version 1 matches → success.
- User B: email version 1 still matches → success.

Both updates accepted

Final database:

```json
{
  "customerId": 101,
  "nickname": "Savings",
  "email": "new@example.com",
  "nicknameVersion": 2,
  "emailVersion": 2
}
```

Both updates succeed without overwriting each other.

## **2. Backend design: Field-level version numbers**

Instead of maintaining one version for the entire profile, maintain separate versions for independently editable fields.

Example:

| Field    | Value            | Version |
| -------- | ---------------- | ------- |
| nickname | My Account       | 1       |
| email    | old\@example.com | 1       |
| phone    | 9876543210       | 1       |

When User A changes the nickname, only the nickname version increments.

When User B changes the email, only the email version increments.

### **Database update for User A**

```sql
UPDATE customer
SET nickname = 'Savings',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

### **Database update for User B**

```sql
UPDATE customer
SET email = 'new@example.com',
    email_version = email_version + 1
WHERE customer_id = 101
  AND email_version = 1;
```

Both SQL statements can succeed because they validate different fields.

**Important:** Each conditional update must execute atomically. For multi-field updates, use a database transaction and validate all requested fields together.

## **3. What if both users update the same field?**

Suppose both users change the nickname.

```plaintext
User A → Savings
User B → Emergency Fund
```

Both submit nickname version 1.

The backend executes:

```sql
UPDATE customer
SET nickname = 'Savings',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

User A succeeds. The version becomes 2.

User B executes:

```sql
UPDATE customer
SET nickname = 'Emergency Fund',
    nickname_version = nickname_version + 1
WHERE customer_id = 101
  AND nickname_version = 1;
```

Zero rows are updated.

Conflict detected

The backend returns:

```http
409 Conflict
```

```json
{
  "message": "Nickname was modified by another user.",
  "conflictingFields": ["nickname"],
  "currentData": {
    "nickname": "Savings",
    "nicknameVersion": 2
  }
}
```

The frontend can now show the latest nickname and ask the user whether they want to keep the existing value or submit their change again.

## **4. API design using PATCH**

I would use PATCH to update only the fields that the user actually changed.

User A:

```http
PATCH /customers/101
```

```json
{
  "nickname": "Savings",
  "expectedVersions": {
    "nickname": 1
  }
}
```

User B:

```http
PATCH /customers/101
```

```json
{
  "email": "new@example.com",
  "expectedVersions": {
    "email": 1
  }
}
```

The backend validates only the modified fields.

A more scalable alternative is to send a field-version map with the response:

```json
{
  "customerId": 101,
  "nickname": "My Account",
  "email": "old@example.com",
  "fieldVersions": {
    "nickname": 1,
    "email": 1,
    "phone": 1
  }
}
```

This keeps concurrency metadata separate from the actual field values.

## **5. RTK Query implementation**

Now let's implement the frontend integration.

### **Step 1: Customer API**

```javascript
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
      query: (customerId) => `/customers/${customerId}`,

      providesTags: (result, error, id) => [
        { type: 'Customer', id },
      ],
    }),

    updateCustomerField: builder.mutation({
      query: ({
        customerId,
        field,
        value,
        expectedVersion,
      }) => ({
        url: `/customers/${customerId}`,
        method: 'PATCH',

        body: {
          [field]: value,
          expectedVersions: {
            [field]: expectedVersion,
          },
        },
      }),

      // Refresh authoritative profile data after success or conflict.
      invalidatesTags: (result, error, { customerId }) =>
        result || error?.status === 409
          ? [{ type: 'Customer', id: customerId }]
          : [],
    }),
  }),
});

export const {
  useGetCustomerQuery,
  useUpdateCustomerFieldMutation,
} = customerApi;
```

### **Step 2: Update a specific field**

```javascript
function CustomerProfile({ customerId }) {
  const { data: customer } = useGetCustomerQuery(customerId);

  const [updateField, { isLoading }] =
    useUpdateCustomerFieldMutation();

  const handleNicknameUpdate = async () => {
    try {
      await updateField({
        customerId,
        field: 'nickname',
        value: 'Savings',
        expectedVersion: customer.fieldVersions.nickname,
      }).unwrap();

    } catch (error) {
      if (error.status === 409) {
        alert('Nickname was changed by another user.');
      } else {
        alert('Unable to update customer profile.');
      }
    }
  };

  return (
    <div>
      <h3>{customer?.nickname}</h3>

      <button
        disabled={isLoading}
        onClick={handleNicknameUpdate}
      >
        Update Nickname
      </button>
    </div>
  );
}
```

The email component would use the same mutation but pass `field: 'email'` and its own expected version.

**Note:** This example assumes the backend returns `fieldVersions` in its GET response and that the field names are validated against an allowlist on the server. The backend must also validate field-specific permissions.

## **6. Important architectural consideration: Multi-field updates**

What happens when one user updates both nickname and email in the same request?

```json
{
  "nickname": "Savings",
  "email": "new@example.com",
  "expectedVersions": {
    "nickname": 1,
    "email": 1
  }
}
```

Suppose nickname is already version 2, but email is still version 1.

There are two possible strategies.

| Strategy              | Behavior                                                    |
| --------------------- | ----------------------------------------------------------- |
| Atomic all-or-nothing | Reject the entire update if any field conflicts             |
| Partial success       | Accept non-conflicting fields and reject conflicting fields |

For a banking application, I would generally choose **atomic all-or-nothing for a multi-field operation**, unless the business explicitly requires partial updates.

This avoids confusing partially saved forms.

The backend should validate all requested field versions and update them in one database transaction.

## **7. Important senior-level considerations**

### **A. Field-level versioning is not always appropriate**

Some fields are logically dependent.

For example:

- Country and tax residency.
- Account currency and account configuration.
- Address and postal code.

These fields may need to be updated as one logical group.

Use group-level concurrency control rather than independent field versions.

### **B. Email updates need additional business validation**

Even when the email version matches, the backend must still validate:

- Email format.
- Uniqueness.
- Verification requirements.
- User authorization.

Concurrency control does not replace business validation.

### **C. Audit history**

For banking applications, record:

```json
{
  "customerId": 101,
  "field": "nickname",
  "oldValue": "My Account",
  "newValue": "Savings",
  "updatedBy": "user-123",
  "timestamp": "2026-12-27T10:00:00Z"
}
```

In a real system, audit records should be written reliably alongside the update, usually through a transaction or transactional outbox. Protect sensitive fields such as email and phone from unnecessary exposure in logs.

### **D. ETags versus field versions**

| ETag / record version                | Field-level versions                                |
| ------------------------------------ | --------------------------------------------------- |
| Protects the entire representation   | Protects individual fields                          |
| Simpler to implement                 | More complex                                        |
| May reject independent field changes | Allows independent field changes                    |
| Good default for most APIs           | Useful when independent concurrent edits are common |

## **8. Interview-ready answer**

> I would implement field-level optimistic concurrency control using separate version numbers for independently editable fields.
>
> When a user fetches a customer profile, the backend returns the field values along with their versions.
>
> When the user updates a field, the frontend sends only the changed field and its expected version through a PATCH request.
>
> The backend performs an atomic conditional update. If the field version matches, it updates that field and increments its version. If another user has already modified the same field, the backend returns a conflict response.
>
> This allows two users to update different fields concurrently without losing either change, while preventing silent overwrites when they update the same field.
>
> On the frontend, I would use RTK Query for cache invalidation and refetching so that all active components receive the latest authoritative profile.

## **9. Next advanced interview scenario**

**Scenario: Customer profile update across multiple microservices**

A customer changes their email address.

The backend needs to update:

- Customer Profile Service.
- Notification Service.
- CRM Service.
- Audit Service.

The Profile Service successfully updates the email, but the Notification Service is unavailable. The CRM Service also fails temporarily.

**Question:** How would you design reliable synchronization across these services without using a distributed database transaction?

This tests the Saga pattern, transactional outbox, Kafka, retries, idempotency, eventual consistency and compensation.

