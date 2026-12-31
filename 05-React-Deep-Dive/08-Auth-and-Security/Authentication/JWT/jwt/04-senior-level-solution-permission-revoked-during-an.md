# **Senior-level solution: Permission revoked during an active banking transaction**

The key principle is:

**Authentication and authorization must be checked again at the financial transaction boundary, not only in API middleware.**

A JWT may contain a permission that was valid when it was issued but is no longer valid when the transfer is committed.

For a banking application, I would use **database transactions, row-level locking, atomic permission validation and idempotency**.

## **1. Understand the race condition**

Consider this sequence:

## **Without transaction-level authorization**

**Transfer service**

1. Receives ₹50,000 transfer request.
2. JWT middleware confirms permission.
3. Starts debit operation.
4. Commits transfer.

**Admin service**

1. Administrator revokes permission.
2. Permission database updated.

Race condition

The transfer may commit even though permission was revoked before its commit.

The problem is that middleware authorization and transaction execution are separate operations.

## **2. Define a security linearization point**

I would define a clear rule:

- If permission revocation commits first, the transfer must fail.
- If the transfer's authorized financial transaction commits first, the revocation applies afterward.

This gives both operations a deterministic ordering.

The database transaction becomes the authority for deciding which operation wins.

## **3. Use database row-level locking**

Suppose we maintain this permission table:

```sql
CREATE TABLE user_permissions (
    user_id BIGINT NOT NULL,
    permission VARCHAR(100) NOT NULL,
    enabled BOOLEAN NOT NULL,
    version BIGINT NOT NULL DEFAULT 1,
    updated_at TIMESTAMP NOT NULL,
    PRIMARY KEY (user_id, permission)
);
```

For the transfer, use a database transaction:

```sql
BEGIN;

SELECT enabled, version
FROM user_permissions
WHERE user_id = 101
  AND permission = 'TRANSFER_INITIATE'
FOR UPDATE;

-- Application checks enabled = true.

-- Validate account ownership, transfer limits,
-- available balance and idempotency key.

UPDATE accounts
SET balance = balance - 50000
WHERE account_id = 1001
  AND balance >= 50000;

-- Insert transfer and ledger records.

COMMIT;
```

The important part is:

```sql
FOR UPDATE
```

It locks the permission row until the transaction completes.

The administrator's permission-revocation transaction must acquire the same lock:

```sql
BEGIN;

SELECT enabled
FROM user_permissions
WHERE user_id = 101
  AND permission = 'TRANSFER_INITIATE'
FOR UPDATE;

UPDATE user_permissions
SET enabled = FALSE,
    version = version + 1,
    updated_at = CURRENT_TIMESTAMP
WHERE user_id = 101
  AND permission = 'TRANSFER_INITIATE';

COMMIT;
```

Now both operations coordinate through the same database row.

### **What happens in each race?**

| First transaction to acquire the permission lock | Result                                                     |
| ------------------------------------------------ | ---------------------------------------------------------- |
| Transfer                                         | Transfer completes; revocation waits                       |
| Revocation                                       | Permission becomes disabled; transfer waits and then fails |

This establishes a deterministic ordering.

**Important:** The lock must be acquired and held in the same database transaction that performs the debit and records the transfer. Checking permission in one transaction and debiting in another would reintroduce the race.

## **4. Node.js implementation example**

A simplified service using a transaction-aware database client:

```javascript
async function initiateTransfer({
  userId,
  fromAccountId,
  toAccountId,
  amount,
  idempotencyKey
}) {
  return db.transaction(async (trx) => {

    // 1. Lock and validate permission.
    const permission = await trx("user_permissions")
      .where({
        user_id: userId,
        permission: "TRANSFER_INITIATE"
      })
      .forUpdate()
      .first();

    if (!permission?.enabled) {
      throw new Error("TRANSFER_PERMISSION_DENIED");
    }

    // 2. Check idempotency.
    const existing = await trx("transfers")
      .where({
        user_id: userId,
        idempotency_key: idempotencyKey
      })
      .first();

    if (existing) {
      return existing;
    }

    // 3. Debit only if sufficient funds exist.
    const updated = await trx("accounts")
      .where("account_id", fromAccountId)
      .where("balance", ">=", amount)
      .decrement("balance", amount);

    if (updated !== 1) {
      throw new Error("INSUFFICIENT_BALANCE");
    }

    // 4. Record transfer and ledger entries.
    const [transfer] = await trx("transfers")
      .insert({
        user_id: userId,
        from_account_id: fromAccountId,
        to_account_id: toAccountId,
        amount,
        idempotency_key: idempotencyKey,
        status: "COMPLETED"
      })
      .returning("*");

    return transfer;
  });
}
```

This is illustrative. A production implementation also needs account ownership checks, currency and amount validation, atomic ledger entries, unique idempotency constraints and appropriate error handling.

## **5. What if the permission service and transfer service use different databases?**

This is an important senior-level complication.

Suppose:

- Authorization service owns the permission database.
- Transfer service owns the banking database.

A normal database row lock cannot coordinate transactions across two independent databases.

I would consider these options:

| Approach                              | Description                                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Shared authorization database         | Both operations coordinate using the same authoritative permission record                                                |
| Centralized authorization transaction | Authorization and debit are committed through one transaction boundary                                                   |
| Distributed workflow                  | Use a carefully designed reservation/state-machine protocol                                                              |
| Version-based authorization           | Use permission versions with atomic validation, provided revocation and transfer share a reliable coordination mechanism |

A simple Redis permission check is not sufficient for a strict guarantee because permission revocation and transfer commitment can race.

For a high-value banking transfer, I would prefer a transaction boundary that can serialize the permission decision and financial commitment.

## **6. What about external payment providers?**

A database transaction cannot atomically commit with an external bank or payment network.

For that reason, I would separate internal authorization and dispatch:

```plaintext
REQUEST_RECEIVED
       |
       v
AUTHORIZATION_CHECKED
       |
       v
TRANSFER_RESERVED
       |
       v
DISPATCH_PENDING
       |
       v
EXTERNAL_PROVIDER
       |
       v
SUCCESS / FAILED / UNKNOWN
```

The transfer service should:

1. Validate permission and reserve the transfer atomically.
2. Write a transactional outbox event.
3. Commit the database transaction.
4. Dispatch the event asynchronously.
5. Use the same provider idempotency key for retries.
6. Reconcile uncertain outcomes rather than blindly submitting again.

The business must explicitly define whether revocation cancels transfers that have been authorized and reserved but not yet dispatched. If it does, cancellation and dispatch need their own coordinated state transition.

A permission revoked after an external provider has accepted a transfer cannot automatically undo that external action.

## **7. Important additional safeguards**

| Concern                    | Solution                                                     |
| -------------------------- | ------------------------------------------------------------ |
| Duplicate transfer request | Idempotency key + unique database constraint                 |
| Two simultaneous transfers | Account row locking or conditional balance update            |
| Permission revoked         | Shared permission-row locking                                |
| Deadlocks                  | Consistent lock ordering and bounded retries                 |
| JWT has stale permissions  | Do not rely on JWT permission claims for final authorization |
| Audit requirements         | Record permission version, actor, decision and transfer ID   |
| External provider timeout  | Reconciliation and stable provider reference                 |

For deadlocks, all relevant services should acquire locks in a consistent order, for example: permission record, account records in sorted account-ID order, then transfer records.

## **8. Interview-ready answer**

> I would not rely only on JWT middleware for financial authorization because JWT permissions can become stale.
>
> I would validate the user's current transfer permission inside the same database transaction that performs the debit and records the ledger entries.
>
> Both the transfer operation and administrator permission-revocation operation would acquire a lock on the same permission record using `SELECT FOR UPDATE`.
>
> This creates a deterministic ordering: if revocation commits first, the transfer sees the disabled permission and fails. If the transfer obtains the lock and commits first, revocation waits and takes effect afterward.
>
> I would additionally use idempotency keys, conditional balance updates, ledger consistency and transactional outbox processing for external payment dispatch.
>
> This ensures that a transfer cannot commit using permission that was revoked before its authorization transaction acquired the required lock.

## **Test your senior-level understanding**

Consider this variation:

**Two transfers and one permission revocation happen simultaneously.**

- Transfer A: ₹50,000
- Transfer B: ₹30,000
- Administrator revokes `TRANSFER_INITIATE`.
- Both transfers have already passed JWT middleware.
- All three operations reach the database at nearly the same time.

**Question:** How would you guarantee that either both transfers execute before revocation, or both are rejected after revocation, rather than allowing one transfer and rejecting the other?

This introduces an even deeper concept: **transaction ordering, isolation levels and authorization epochs.**

