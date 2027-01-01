# Solution 2: Optimistic locking

### **Solution 2: Optimistic locking**

Use a version column:

```sql
UPDATE orders
SET status = 'COMPLETED',
    version = version + 1
WHERE id = $1
  AND version = $2;
```

If no row is updated, the consumer has a stale version. Reload the record and decide whether to retry or reject the operation.

