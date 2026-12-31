# Object Groupby

**177. `Object.groupBy()**`

```javascript
function groupBy(items, callback) {
  return items.reduce((acc, item, index) => {
    const key = callback(item, index);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, Object.create(null));
}
```

