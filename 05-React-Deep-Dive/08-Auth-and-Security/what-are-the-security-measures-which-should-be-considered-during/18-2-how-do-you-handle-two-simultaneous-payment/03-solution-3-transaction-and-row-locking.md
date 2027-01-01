# Solution 3: Transaction and row locking

## **Solution 3: Transaction and row locking**

```sql
BEGIN;

SELECT balance
FROM accounts
WHERE id = $1
FOR UPDATE;

-- Validate balance.

UPDATE accounts
SET balance = balance - $2
WHERE id = $1;

INSERT INTO payments (...);

COMMIT;
```

The row lock ensures concurrent transactions cannot independently proceed using the same unlocked balance.

For a real transfer, lock source and destination accounts in a consistent order, validate ownership and status, and create balanced ledger entries within the same transaction.

## **Architecture**

**Request A**

Key: K123

**Request B**

Key: K123

**Idempotency check + unique constraint**

**One logical payment**

**Same result returned to retries**

### **What if two requests use different keys?**

Idempotency keys alone cannot identify every duplicate payment.

Additional business-level duplicate detection, payment authorization, transaction limits, and account locking may be required.

**Interview takeaway:** Frontend button disabling improves UX, but backend idempotency and database concurrency controls provide actual protection.

