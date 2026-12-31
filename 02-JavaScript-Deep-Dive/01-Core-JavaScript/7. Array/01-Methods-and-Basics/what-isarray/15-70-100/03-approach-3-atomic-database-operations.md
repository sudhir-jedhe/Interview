# Approach 3: Atomic database operations

### **Approach 3: Atomic database operations**

For counters and inventory, prefer atomic updates instead of reading and then writing from application code.

Unsafe approach:

```javascript
const stock = await getStock(productId);

if (stock > 0) {
    await updateStock(productId, stock - 1);
}
```

Two requests can read the same stock value and both update it.

Safer SQL:

```sql
UPDATE products
SET stock = stock - 1
WHERE id = 101
  AND stock > 0;
```

Check the affected row count to determine whether stock was successfully reserved.

