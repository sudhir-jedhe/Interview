# Build pagination logic from scratch

## **29. Build pagination logic from scratch**

**Problem:** Return records for a selected page.

```javascript
function paginate(items, page, pageSize) {
  if (!Number.isInteger(pageSize) || pageSize <= 0) {
    throw new Error("Invalid page size");
  }

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

  const start = (currentPage - 1) * pageSize;

  return {
    data: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems,
    hasNext: currentPage < totalPages,
    hasPrevious: currentPage > 1,
  };
}

const users = Array.from({ length: 25 }, (_, i) => `User ${i + 1}`);

console.log(paginate(users, 2, 10));
```

**Complexity:** O(pageSize) for the returned slice.

**Optimization:** For large datasets, use backend pagination. Cursor-based pagination is useful when records change frequently.

