# Find Most Frequently Occurring Elements (Top Frequencies)

### 160. Find Most Frequently Occurring Elements (Top Frequencies)

Returns the elements with the highest frequency count in an array.

```javascript
function findFrequent(arr) {
  if (arr.length === 0) return [];

  const counts = new Map();
  let maxFreq = 0;

  for (const item of arr) {
    const count = (counts.get(item) || 0) + 1;
    counts.set(item, count);
    if (count > maxFreq) {
      maxFreq = count;
    }
  }

  const result = [];
  for (const [key, count] of counts.entries()) {
    if (count === maxFreq) {
      result.push(key);
    }
  }

  return result;
}

```

