# Sort by Order Map

### 178. Sort by Order Map

Sorts an array of items based on a custom prioritized sequence array.

```javascript
function sortByOrder(arr, order) {
  const orderMap = new Map();
  order.forEach((item, index) => {
    orderMap.set(item, index);
  });

  return arr.sort((a, b) => {
    const rankA = orderMap.has(a) ? orderMap.get(a) : Infinity;
    const rankB = orderMap.has(b) ? orderMap.get(b) : Infinity;
    return rankA - rankB;
  });
}

```

---

