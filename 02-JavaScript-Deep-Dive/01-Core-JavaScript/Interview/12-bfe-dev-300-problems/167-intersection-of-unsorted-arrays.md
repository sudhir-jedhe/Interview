# Intersection of Unsorted Arrays

### 167. Intersection of Unsorted Arrays

Finds common elements across two unsorted arrays without duplicates.

```javascript
function getIntersection(arr1, arr2) {
  const set1 = new Set(arr1);
  const result = new Set();

  for (const item of arr2) {
    if (set1.has(item)) {
      result.add(item);
    }
  }

  return Array.from(result);
}

```

---

