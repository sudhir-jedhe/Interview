# Paginate API Calls

**56. Paginate API Calls**

```javascript
async function paginate(fetcher, maxLimit = Infinity) {
  const res = [];
  let cursor = null;
  while (res.length < maxLimit) {
    const { items, nextCursor } = await fetcher(cursor);
    if (!items || !items.length) break;
    for (const item of items) {
      res.push(item);
      if (res.length >= maxLimit) break;
    }
    if (!nextCursor || cursor === nextCursor) break;
    cursor = nextCursor;
  }
  return res;
}
```

