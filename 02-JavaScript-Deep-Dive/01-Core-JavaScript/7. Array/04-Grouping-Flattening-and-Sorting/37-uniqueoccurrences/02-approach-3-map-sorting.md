# Approach 3: Map + sorting

### **Approach 3: Map + sorting**

```javascript
function uniqueOccurrences(arr) {
    const map = new Map();

    for (const num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    const counts = [...map.values()].sort((a, b) => a - b);

    for (let i = 1; i < counts.length; i++) {
        if (counts[i] === counts[i - 1]) {
            return false;
        }
    }

    return true;
}
```

Example:

```javascript
const counts = [3, 2, 1];

// After sorting
[1, 2, 3]
```

If duplicate frequencies exist:

```javascript
[2, 2, 3]
```

The adjacent comparison detects them.

**Complexity:**

- Time: \\(O(n + k\log k)\\).
- Space: \\(O(k)\\), excluding implementation-dependent sorting workspace.

