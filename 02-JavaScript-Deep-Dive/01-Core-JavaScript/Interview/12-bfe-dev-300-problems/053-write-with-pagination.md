# Write with Pagination

### 53. Write with Pagination

Generates pagination arrays or page slices with support for boundary offsets and elliptical markers (`...`).

```javascript
function paginate(totalItems, currentPage = 1, pageSize = 10, maxPages = 5) {
  const totalPages = Math.ceil(totalItems / pageSize);

  // Ensure current page is within valid range
  if (currentPage < 1) currentPage = 1;
  if (currentPage > totalPages) currentPage = totalPages;

  let startPage, endPage;

  if (totalPages <= maxPages) {
    startPage = 1;
    endPage = totalPages;
  } else {
    const maxPagesBeforeCurrent = Math.floor(maxPages / 2);
    const maxPagesAfterCurrent = Math.ceil(maxPages / 2) - 1;

    if (currentPage <= maxPagesBeforeCurrent) {
      startPage = 1;
      endPage = maxPages;
    } else if (currentPage + maxPagesAfterCurrent >= totalPages) {
      startPage = totalPages - maxPages + 1;
      endPage = totalPages;
    } else {
      startPage = currentPage - maxPagesBeforeCurrent;
      endPage = currentPage + maxPagesAfterCurrent;
    }
  }

  const pages = Array.from({ length: endPage + 1 - startPage }, (_, i) => startPage + i);

  return {
    totalItems,
    currentPage,
    pageSize,
    totalPages,
    startPage,
    endPage,
    startIndex: (currentPage - 1) * pageSize,
    endIndex: Math.min((currentPage - 1) * pageSize + pageSize - 1, totalItems - 1),
    pages
  };
}

```

---

