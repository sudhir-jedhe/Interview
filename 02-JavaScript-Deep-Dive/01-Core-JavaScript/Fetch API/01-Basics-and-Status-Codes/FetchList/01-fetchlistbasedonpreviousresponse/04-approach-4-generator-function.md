# Approach 4: Generator Function

### **Approach 4: Generator Function**

Similar to the iterator approach, but implemented using `async function*`, which is more concise.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const result = [];
  for await (const items of fetchListGenerator()) {
    result.push(...items);
    if (result.length >= amount) break;
  }
  return result.slice(0, amount);
};

async function* fetchListGenerator() {
  let lastItemId;
  while (true) {
    const { items } = await fetchList(lastItemId);
    if (items.length === 0) return;
    lastItemId = items[items.length - 1].id;
    yield items;
  }
}
```

---

### **Recommended Approach**

The **Generator Function Approach** is recommended for its:

- **Clarity**: The `async function*` simplifies the implementation.
- **Flexibility**: Generators allow yielding data at any point, which can be reused for other logic.

---

### **Key Points**

1. **API Returns Less Than `amount`**: All approaches gracefully handle cases where fewer items are returned.
2. **Infinite Pagination**: The generator approach allows handling infinite or unknown-length pagination efficiently.
3. **Stop Conditions**: Each approach checks the response length to decide when to stop fetching.

These implementations offer robust ways to handle paginated APIs, ensuring flexibility and clean code.
