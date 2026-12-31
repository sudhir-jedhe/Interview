# Approach 4: Object + Set

### **Approach 4: Object + Set**

For integer inputs, an object can also be used as a frequency dictionary.

```javascript
function uniqueOccurrences(arr) {
    const frequency = Object.create(null);

    for (const num of arr) {
        frequency[num] = (frequency[num] || 0) + 1;
    }

    const counts = Object.values(frequency);

    return new Set(counts).size === counts.length;
}
```

**Important:** This works for integer inputs, but `Map` is more general because it preserves key types and supports arbitrary values without string-key conversion.

## **4. Dry run with an example**

Input:

```javascript
const arr = [1, 2, 2, 1, 1, 3];
```

**Step 1: Build frequency map**

| Number | Frequency |
| ------ | --------- |
| 1      | 3         |
| 2      | 2         |
| 3      | 1         |

**Step 2: Extract frequencies**

```javascript
[3, 2, 1]
```

**Step 3: Create Set**

```javascript
new Set([3, 2, 1]);
```

Result:

```javascript
Set(3) { 3, 2, 1 }
```

**Step 4: Compare sizes**

```javascript
3 === 3; // true
```

Final result: `true`.

## **5. Real-world scenarios**

### **Scenario 1: API request frequency validation**

Suppose an API collects the number of requests made by different users.

```javascript
const requests = [
    "user1",
    "user2",
    "user1",
    "user3",
    "user2",
    "user1"
];
```

Frequencies:

- user1 → 3
- user2 → 2
- user3 → 1

You can use the same algorithm to determine whether every user has a different request count.

Note: This is a frequency-analysis example, not a substitute for rate-limiting or abuse detection.

### **Scenario 2: Product sales distribution**

Suppose a sales report contains product IDs:

```javascript
const sales = [
    "P101",
    "P102",
    "P101",
    "P103",
    "P102",
    "P101"
];
```

The algorithm checks whether each product has a distinct number of sales.

### **Scenario 3: Event processing**

Suppose a batch contains event types:

```javascript
const events = [
    "LOGIN",
    "LOGOUT",
    "LOGIN",
    "PURCHASE",
    "LOGOUT"
];
```

You can calculate event frequencies and verify whether each event type has a unique frequency.

## **6. Important edge cases**

| Input                | Output  | Reason                   |
| -------------------- | ------- | ------------------------ |
| `[]`                 | `true`  | No duplicate frequencies |
| `[1]`                | `true`  | Only one frequency       |
| `[1, 2]`             | `false` | Both occur once          |
| `[1, 1, 2, 2]`       | `false` | Both occur twice         |
| `[1, 1, 1, 2, 2, 3]` | `true`  | Frequencies 3, 2, 1      |
| `[0, -1, 0, -1, -1]` | `true`  | Frequencies 2 and 3      |
| `[5, 5, 5, 5]`       | `true`  | Only one distinct value  |

**Important edge case:** An empty array returns `true` because there are no frequency collisions. This follows the usual mathematical definition of the property.

## **7. Common interview follow-up questions**

**15 interview questions**

15/15 revealed

**1. Why do we use Map instead of an object?**

Map supports arbitrary key types, preserves key identity, and avoids object property-key conversion.

**2. Why do we use Set?**

Set automatically stores unique frequency values.

**3. Can we solve this without Set?**

Yes. Use a frequency array or sort the frequency values and compare adjacent entries.

**4. Why compare Set.size with Map.size?**

The Map contains one entry per distinct input value. The Set contains one entry per distinct frequency. Equal sizes mean no frequency was duplicated.

**5. What is the time complexity?**

O(n) expected for the Map + Set solution.

**6. What is the space complexity?**

O(k), where k is the number of distinct input values.

**7. What happens for an empty array?**

Returns true because there are no repeated frequencies.

**8. Can two values have the same frequency?**

Yes, but then the function returns false.

**9. Can we use sort instead of Set?**

Yes. Sort frequencies and compare adjacent values. Complexity becomes O(n + k log k).

**10. What if input contains strings instead of integers?**

Map supports strings directly, so the same algorithm works.

**11. What if input contains objects?**

Map compares object keys by reference identity, not by object properties.

**12. Why is sorting unnecessary in the Set approach?**

Set detects duplicate frequencies directly, so ordering does not matter.

**13. Can we use a regular object for counting?**

Yes, for suitable primitive inputs, but Map is safer for general JavaScript values.

**14. How would you return duplicate frequencies instead of a boolean?**

Track counts in a second Map and return frequency values whose frequency-of-frequency is greater than one.

**15. How would you handle a very large streaming dataset?**

Maintain a Map of element frequencies. At the end, scan those counts with a Set. For unbounded input, memory requirements must be considered.

Hide all answers

## **8. Complexity comparison**

| Approach              | Time                | Space      |
| --------------------- | ------------------- | ---------- |
| Map + Set             | \\(O(n)\\) expected | \\(O(k)\\) |
| Map + frequency array | \\(O(n)\\) expected | \\(O(n)\\) |
| Map + sorting         | \\(O(n+k\log k)\\)  | \\(O(k)\\) |
| Object + Set          | \\(O(n)\\) expected | \\(O(k)\\) |

## **9. Recommended interview answer**

If asked to solve this problem in a senior JavaScript interview, I would choose **Map + Set**.

```javascript
function uniqueOccurrences(arr) {
    const frequency = new Map();

    for (const num of arr) {
        frequency.set(num, (frequency.get(num) ?? 0) + 1);
    }

    const uniqueFrequencies = new Set(frequency.values());

    return uniqueFrequencies.size === frequency.size;
}
```

Why this solution?

- Single pass to calculate frequencies.
- Single pass to check uniqueness.
- No sorting required.
- Handles negative integers and zero.
- Expected \\(O(n)\\) time complexity.

**Senior-level insight:** This problem is an example of a two-level frequency pattern: first count how often each value appears, then check how often each frequency appears. Understanding this pattern helps solve many frequency, grouping, and duplicate-detection problems.
