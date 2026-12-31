# Call APIs with Pagination

### 56. Call APIs with Pagination

Fetches data across paginated endpoints until reaching a required total amount.

```javascript
async function fetchListWithAmount(fetchList, amount = 5) {
  const result = [];
  let pageIndex = 1;

  while (result.length < amount) {
    const response = await fetchList(pageIndex);
    const { items } = response;

    if (!items || items.length === 0) break;

    result.push(...items);
    pageIndex++;
  }

  return result.slice(0, amount);
}

```

---

