# Solution 2 – Pagination

### **Solution 2 – Pagination**

Instead of displaying all combinations:

```javascript
const pageSize = 50;

const startIndex = (currentPage - 1) * pageSize;

const visibleProducts = products.slice(
    startIndex,
    startIndex + pageSize
);
```

Pagination reduces the number of displayed elements.

For very large datasets, consider generating combinations on demand rather than creating the full 100,000-item array first.

