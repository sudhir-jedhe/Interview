# Approach 2: Map + frequency array

### **Approach 2: Map + frequency array**

Instead of using a Set, we can use an array to track whether a frequency has already appeared.

```javascript
function uniqueOccurrences(arr) {
    const map = new Map();

    for (const num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    const seen = [];

    for (const count of map.values()) {
        if (seen[count]) {
            return false;
        }

        seen[count] = true;
    }

    return true;
}
```

**Complexity:**

- Time: \\(O(n)\\) expected.
- Space: \\(O(n)\\) worst case.

The frequency array is indexed by occurrence count. Since each frequency is at most `arr.length`, it works for this problem.

