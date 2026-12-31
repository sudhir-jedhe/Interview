# Approach 1 – Using a Map (frequency counting)

### **Approach 1 – Using a Map (frequency counting)**

Count how many times each number appears, then find the number with frequency one.

```javascript
function singleNumber(nums) {
  const frequency = new Map();

  for (const num of nums) {
    frequency.set(
      num,
      (frequency.get(num) || 0) + 1
    );
  }

  for (const [num, count] of frequency) {
    if (count === 1) {
      return num;
    }
  }
}
```

**Example:**

```javascript
singleNumber([4, 1, 2, 1, 2]);
// 4
```

Frequency map:

```javascript
Map {
  4 => 1,
  1 => 2,
  2 => 2
}
```

- Time: O(n) average.
- Space: O(n).

**When useful:** When you need frequencies of all values, not just the unique number.

