# Intersection of Unsorted Arrays

**167. Intersection of Unsorted Arrays**

```javascript
function getIntersection(a, b) {
  const setA = new Set(a);
  return Array.from(new Set(b.filter((i) => setA.has(i))));
}
```

