# Approach 2: Async/Await Loop

### **Approach 2: Async/Await Loop**

Uses a `while` loop to fetch data until the conditions are met. This approach is cleaner and easier to read.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const result = [];
  while (result.length < amount) {
    const lastItem = result[result.length - 1];
    const { items } = await fetchList(lastItem?.id);
    result.push(...items);
    if (!items.length) break;
  }
  return result.slice(0, amount);
};
```

---

