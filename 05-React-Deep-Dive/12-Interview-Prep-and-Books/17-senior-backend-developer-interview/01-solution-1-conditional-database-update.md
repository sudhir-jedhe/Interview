# Solution 1: Conditional database update

### **Solution 1: Conditional database update**

Use an atomic conditional update:

```sql
UPDATE orders
SET status = 'PROCESSING',
    version = version + 1
WHERE id = $1
  AND status = 'PENDING';
```

Check the affected row count.

- One row updated: consumer successfully acquired the transition.
- Zero rows updated: another consumer already changed the order or the state is no longer eligible.

