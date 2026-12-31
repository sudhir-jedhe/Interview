# Approach 2: Pessimistic locking

### **Approach 2: Pessimistic locking**

Pessimistic locking locks a database row while a transaction is processing it.

Example:

```sql
BEGIN;

SELECT *
FROM customers
WHERE id = 101
FOR UPDATE;

UPDATE customers
SET status = 'INACTIVE'
WHERE id = 101;

COMMIT;
```

Another transaction attempting to acquire the same row lock must wait until the first transaction finishes.

**Use cases:**

- Critical inventory operations.
- Financial ledger updates.
- Operations where conflicting changes are frequent.
- Multi-step transactions requiring exclusive access.

Be careful with long-running transactions because they can cause lock contention and deadlocks.

