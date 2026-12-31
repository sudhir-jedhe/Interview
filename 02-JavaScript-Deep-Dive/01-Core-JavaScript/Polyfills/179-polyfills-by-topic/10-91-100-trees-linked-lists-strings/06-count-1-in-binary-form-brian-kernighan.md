# Count "1" in Binary Form (Brian Kernighan)

**96. Count "1" in Binary Form (Brian Kernighan)**

```javascript
function countOne(n) {
  let count = 0;
  while (n) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

