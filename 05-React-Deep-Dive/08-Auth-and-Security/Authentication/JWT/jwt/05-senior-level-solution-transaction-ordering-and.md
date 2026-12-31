# **Senior-level solution: Transaction ordering and authorization epochs**

This scenario introduces an important distinction:

**Row-level locking guarantees ordering of individual transactions, but it does not automatically guarantee that two separate transfers are treated as one logical group.**

If the business requirement is that both transfers must execute before revocation or both must be rejected after revocation, we need an explicit **authorization epoch and batch-level transaction boundary**.

## **1. Understand the problem**

Three operations arrive simultaneously:

- Transfer A: ₹50,000
- Transfer B: ₹30,000
- Permission revocation

Both transfers already passed JWT middleware, but that middleware decision is not authoritative.

A simple `SELECT FOR UPDATE` on the permission row could produce this result:

| Operation  | Result                                |
| ---------- | ------------------------------------- |
| Transfer A | Acquires permission lock and succeeds |
| Revocation | Waits for Transfer A                  |
| Transfer B | Waits for the permission lock         |
| Revocation | Acquires lock and disables permission |
| Transfer B | Sees revoked permission and fails     |

This gives one successful transfer and one rejected transfer.

That is valid for independent transfers, but it violates the new business requirement.

## **2. Introduce authorization epochs**

Maintain a version number for the user's permission.

Example:

**Permission record**

User ID

**101**

Permission

**TRANSFER_INITIATE**

Enabled

true

Authorization epoch

**5**

When permission is revoked:

```sql
UPDATE user_permissions
SET enabled = FALSE,
    version = version + 1
WHERE user_id = 101
  AND permission = 'TRANSFER_INITIATE';
```

The authorization epoch changes from 5 to 6.

Each transfer must validate the epoch it was authorized against.

However, an epoch by itself does not guarantee atomicity across two independent transfers. We need to define their grouping.

## **3. Treat both transfers as one logical batch**

If the business explicitly requires all-or-nothing behavior, both transfers must be part of one batch transaction.

For example:

```plaintext
Batch ID: BATCH-1001
Authorization epoch: 5

Transfer A: ₹50,000
Transfer B: ₹30,000
```

The batch transaction:

1. Locks the permission record.
2. Checks `enabled = true`.
3. Captures the current authorization epoch.
4. Validates both transfers.
5. Locks the required account records in a consistent order.
6. Performs both debits.
7. Writes both ledger entries.
8. Records the batch result.
9. Commits everything together.

If any validation fails, roll back the entire batch.

### **SQL-style example**

```sql
BEGIN;

-- 1. Lock permission.
SELECT enabled, version
FROM user_permissions
WHERE user_id = 101
  AND permission = 'TRANSFER_INITIATE'
FOR UPDATE;

-- 2. Application validates enabled = true.

-- 3. Lock accounts in consistent order.
SELECT account_id, balance
FROM accounts
WHERE account_id IN (1001, 1002, 1003)
ORDER BY account_id
FOR UPDATE;

-- 4. Validate both transfers.

-- 5. Debit both accounts.
UPDATE accounts
SET balance = balance - 50000
WHERE account_id = 1001
  AND balance >= 50000;

UPDATE accounts
SET balance = balance - 30000
WHERE account_id = 1002
  AND balance >= 30000;

-- Application verifies both updates succeeded.

-- 6. Insert both transfer records and ledger entries.

-- 7. Commit both together.
COMMIT;
```

The two transfers and their ledger entries must be in the same database transaction.

The administrator's revocation operation must acquire the same permission-row lock.

## **4. What happens when revocation arrives first?**

## **Case A: Revocation wins**

1. **Administrator locks permission**

   Epoch 5, enabled = true.
2. **Administrator revokes permission**

   Epoch becomes 6, enabled = false.
3. **Revocation commits**

   Permission lock is released.
4. **Transfer batch acquires lock**

   It reads enabled = false.
5. **Both transfers rejected**

   Batch rolled back

## **5. What happens when the batch wins?**

## **Case B: Transfer batch wins**

1. **Batch locks permission**

   Epoch 5, enabled = true.
2. **Batch validates both transfers**

   ₹50,000 + ₹30,000.
3. **Both transfers and ledger entries commit**

   Both successful
4. **Administrator acquires permission lock**

   Revocation can now proceed.
5. **Permission revoked**

   Epoch becomes 6.

This provides the all-or-nothing behavior the business requires.

## **6. What if transfers are separate API requests?**

This is the most important interview follow-up.

If Transfer A and Transfer B are independent API requests, they cannot automatically be treated as one atomic batch.

You need an explicit business-level grouping mechanism.

For example:

```json
{
  "batchId": "BATCH-1001",
  "authorizationEpoch": 5,
  "transfers": [
    {
      "transferId": "T1",
      "amount": 50000
    },
    {
      "transferId": "T2",
      "amount": 30000
    }
  ]
}
```

The backend treats this as one logical operation.

If the two requests must remain independent, then the correct policy is to allow the lock acquisition order to determine the outcome. One transfer may succeed and the other may fail.

**You cannot guarantee all-or-nothing behavior across independent transactions without introducing a shared transaction or workflow boundary.**

## **7. Which isolation level should we use?**

| Isolation level | Behavior                           | Suitability                                        |
| --------------- | ---------------------------------- | -------------------------------------------------- |
| Read Committed  | Each statement sees committed data | Suitable with explicit row locks                   |
| Repeatable Read | Consistent transaction snapshot    | Depends on database locking semantics              |
| Serializable    | Strongest transaction isolation    | Useful for complex invariants, may require retries |

My preference:

- Use explicit row-level locks for permission serialization.
- Use atomic conditional updates for account balances.
- Use a single transaction for the batch.
- Consider Serializable isolation where additional cross-row invariants require it.
- Retry serialization failures or deadlocks safely using the same idempotency key.

Serializable isolation alone does not create an all-or-nothing relationship between two separate API transactions. The batch boundary is still necessary.

## **8. Production architecture**

**Transfer Batch API**

Batch ID + idempotency key

**Authorization service**

Lock permission record and validate epoch

**Database transaction**

Validate accounts, balances and both transfers

**Atomic commit**

Both transfers + ledger entries + outbox events

**Outbox worker**

External payment dispatch and reconciliation

For external transfers, the database transaction cannot guarantee that both external payments succeed together. That requires a distributed workflow, provider idempotency and explicit compensation or reconciliation rules.

## **9. Interview-ready conclusion**

> I would introduce an authorization epoch for permission changes and use a shared database permission record as the serialization point.
>
> Both the transfer batch and administrator revocation would lock that record using `SELECT FOR UPDATE`.
>
> If revocation commits first, the batch sees the disabled permission and both transfers are rejected. If the batch acquires the lock first, it validates both transfers and commits both financial operations atomically before revocation can proceed.
>
> Since the business requires both transfers to succeed or fail together, I would group them under a batch ID and execute them in one database transaction. If they are independent requests, all-or-nothing behavior cannot be guaranteed without introducing a shared workflow boundary.
>
> I would additionally use idempotency keys, consistent lock ordering, atomic ledger updates and transactional outbox processing for external payment operations.

## **Next challenge: Permission changes across microservices**

**Scenario:**

Your banking application has three microservices:

- Authorization Service: owns user permissions.
- Transfer Service: processes transfers.
- Account Service: manages account balances.

All three have separate databases.

An administrator revokes `TRANSFER_INITIATE` in the Authorization Service. However, the Transfer Service receives the Kafka permission-revocation event two seconds later.

During those two seconds, a customer initiates a transfer.

**Question:** How would you guarantee that the Transfer Service cannot authorize a new transfer using stale permission data?

This tests distributed authorization, event consistency, synchronous validation, authorization leases and fail-closed security design.

