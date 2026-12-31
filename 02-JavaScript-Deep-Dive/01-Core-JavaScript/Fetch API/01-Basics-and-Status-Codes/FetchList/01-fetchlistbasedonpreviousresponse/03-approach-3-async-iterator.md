# Approach 3: Async Iterator

### **Approach 3: Async Iterator**

Uses an async iterator to fetch pages of items. The iterator's `next` method fetches the next page.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const result = [];
  for await (const items of fetchListIterator()) {
    result.push(...items);
    if (result.length >= amount) break;
  }
  return result.slice(0, amount);
};

function fetchListIterator() {
  let lastItemId;
  return {
    [Symbol.asyncIterator]() {
      return this;
    },
    async next() {
      const { items } = await fetchList(lastItemId);
      if (items.length === 0) {
        return { done: true };
      }
      lastItemId = items[items.length - 1].id;
      return { done: false, value: items };
    }
  };
}
```

---

