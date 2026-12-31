# Approach 1: Recursive Function

### **Approach 1: Recursive Function**

A recursive approach calls `fetchList` repeatedly until either the desired number of items is fetched or the API returns no more items.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const result = [];
  return makeFetch();

  function makeFetch(id) {
    return fetchList(id).then(({ items }) => {
      result.push(...items);
      if (result.length >= amount || !items.length) {
        return result.slice(0, amount);
      }
      const { id: lastItemId } = result[result.length - 1];
      return makeFetch(lastItemId);
    });
  }
};
```

---

