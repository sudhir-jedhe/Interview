# Write a function to convert array into tree structure

## **47. Write a function to convert array into tree structure**

**Input:**

```javascript
const data = [
  { id: 1, name: "Food", parentId: null },
  { id: 2, name: "Pizza", parentId: 1 },
  { id: 3, name: "Burger", parentId: 1 },
  { id: 4, name: "Drinks", parentId: null },
];
```

**Implementation:**

```javascript
function arrayToTree(items) {
  const map = new Map();
  const roots = [];

  items.forEach((item) => {
    map.set(item.id, {
      ...item,
      children: [],
    });
  });

  items.forEach((item) => {
    const node = map.get(item.id);

    if (item.parentId == null) {
      roots.push(node);
    } else {
      const parent = map.get(item.parentId);

      if (parent) {
        parent.children.push(node);
      } else {
        roots.push(node);
      }
    }
  });

  return roots;
}

console.log(arrayToTree(data));
```

**Complexity:** O(n) time and O(n) space.

**Senior follow-ups:**

- Duplicate IDs.
- Missing parents.
- Self-referencing records.
- Circular relationships.
- Multiple roots.

The implementation above treats missing parents as roots. A production API might instead reject invalid data.

