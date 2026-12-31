# Approach 1: Optimistic locking (recommended for many web applications)

### **Approach 1: Optimistic locking (recommended for many web applications)**

Optimistic locking uses a version number.

The client sends the version it originally read.

Example request:

```http
PATCH /api/customers/101
```

```json
{
    "status": "INACTIVE",
    "version": 5
}
```

The backend updates the record only if the version is still 5.

SQL:

```sql
UPDATE customers
SET
    status = 'INACTIVE',
    version = version + 1
WHERE
    id = 101
    AND version = 5;
```

Check the affected row count:

```javascript
if (result.rowCount === 0) {
    throw new Error('Record was modified by another user');
}
```

If User A updates first:

```javascript
{
    id: 101,
    status: 'INACTIVE',
    version: 6
}
```

User B's request still contains version 5.

Its SQL update affects zero rows.

The backend returns:

```http
409 Conflict
```

Example response:

```json
{
    "message": "This record was modified by another user.",
    "currentVersion": 6
}
```

The frontend can now fetch the latest record and ask the user to review the changes.

### **React handling**

```javascript
async function updateCustomer(customer) {
    const response = await fetch(
        `/api/customers/${customer.id}`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: customer.status,
                version: customer.version
            })
        }
    );

    if (response.status === 409) {
        throw new Error(
            'This record was changed by another user. Please refresh.'
        );
    }

    if (!response.ok) {
        throw new Error('Unable to update customer');
    }

    return response.json();
}
```

