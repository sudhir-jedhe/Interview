# Count "1" in Binary Form of an Integer (Hamming Weight)

### 96. Count "1" in Binary Form of an Integer (Hamming Weight)

Uses Brian Kernighan’s algorithm to count set bits in $O(\text{set\_bits})$ steps.

```javascript
function countOne(num) {
  let count = 0;
  // Convert to 32-bit unsigned representation
  let n = num >>> 0;

  while (n > 0) {
    n = n & (n - 1); // Clears the lowest set bit
    count++;
  }

  return count;
}

```

---

