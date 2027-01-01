# Solution 2: Database unique constraint

## **Solution 2: Database unique constraint**

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  idempotency_key VARCHAR(255) NOT NULL,
  amount BIGINT NOT NULL,
  status VARCHAR(30) NOT NULL,

  UNIQUE(user_id, idempotency_key)
);
```

This ensures two requests with the same user and idempotency key cannot create two payment records.

