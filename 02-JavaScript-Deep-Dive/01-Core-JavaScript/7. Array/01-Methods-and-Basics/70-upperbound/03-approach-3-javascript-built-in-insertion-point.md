# Approach 3: JavaScript built-in insertion-point approach

### **Approach 3: JavaScript built-in insertion-point approach**

JavaScript does not provide a native `upperBound()` method for arrays. You can implement a reusable helper, as above, or use a library that provides binary-search insertion points.

## **3. Upper Bound vs Lower Bound**

This is a common senior-level interview question.

| Operation   | Condition       | Meaning                                    |
| ----------- | --------------- | ------------------------------------------ |
| Lower Bound | `arr[mid] >= x` | First element greater than or equal to `x` |
| Upper Bound | `arr[mid] > x`  | First element strictly greater than `x`    |

Example:

```javascript
const arr = [1, 2, 2, 2, 3, 4];
const x = 2;

console.log(lowerBound(arr, x)); // 1
console.log(upperBound(arr, x)); // 4
```

The number of occurrences of `x` is:

```javascript
const count = upperBound(arr, x) - lowerBound(arr, x);

console.log(count); // 3
```

## **4. Real-world applications**

1. **Pagination:** Find the first record with an ID greater than a cursor value.
2. **Time-series data:** Find the first event occurring after a given timestamp.
3. **Scheduling:** Find the first available time slot after a specified time.
4. **Price ranges:** Find the first price strictly greater than a target price.
5. **Leaderboard:** Find the first score above a particular score.

Example: finding the first event after a timestamp.

```javascript
const events = [
    { time: 100 },
    { time: 200 },
    { time: 200 },
    { time: 300 },
    { time: 400 }
];

function findNextEvent(events, timestamp) {
    let left = 0;
    let right = events.length;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (events[mid].time <= timestamp) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return events[left] ?? null;
}

console.log(findNextEvent(events, 200));
// { time: 300 }
```

**Important:** Binary search requires the array to be sorted according to the same comparison rule used by the search.

## **5. Interview questions to practice**

**15 interview questions**

15/15 revealed

**1. What is the difference between upper bound and lower bound?**

> **Answer:**

Lower bound finds the first element >= x. Upper bound finds the first element > x.

**2. Why do we initialize right to arr.length instead of arr.length - 1?**

> **Answer:**

We use a half-open interval [left, right). This allows arr.length to represent the valid insertion position when every element is <= x.

**3. Why do we use left < right instead of left <= right?**

> **Answer:**

The half-open interval becomes empty when left === right. At that point, left is the insertion position.

**4. What happens when duplicate values exist?**

> **Answer:**

Upper bound skips every duplicate equal to x and returns the index immediately after the last occurrence.

**5. How do you count occurrences of a number?**

> **Answer:**

Subtract lowerBound(arr, x) from upperBound(arr, x).

**6. What if the array is not sorted?**

> **Answer:**

Binary search is not valid. Sort a copy first, or use linear search if original order matters.

**7. Can upper bound return arr.length?**

> **Answer:**

Yes. It returns arr.length when no element is strictly greater than x.

**8. What is the space complexity?**

> **Answer:**

O(1) auxiliary space for the iterative implementation.

**9. How would you find the first element greater than or equal to x?**

> **Answer:**

Implement lower bound by changing the comparison to arr[mid] < x.

**10. How would you find the last element less than or equal to x?**

> **Answer:**

Calculate upperBound(arr, x) - 1. Check that the resulting index is non-negative.

**11. How would you search objects by timestamp?**

> **Answer:**

Use the same algorithm but compare arr[mid].timestamp with the target timestamp. Ensure the array is sorted by timestamp.

**12. Can binary search work on descending arrays?**

> **Answer:**

Yes, but the comparison directions must be reversed to match the descending order.

**13. Why is binary search O(log n)?**

> **Answer:**

Each iteration reduces the remaining search interval to approximately half its previous size.

**14. How would you avoid integer overflow in other languages?**

> **Answer:**

Calculate mid as left + floor((right - left) / 2), rather than (left + right) / 2.

**15. How would you test the implementation?**

> **Answer:**

Test empty arrays, all duplicates, values below and above the range, exact matches, missing values, and single-element arrays.

Hide all answers

## **6. Complexity summary**

| Approach                           | Time            | Space      |
| ---------------------------------- | --------------- | ---------- |
| Linear search                      | \\(O(n)\\)      | \\(O(1)\\) |
| Binary search – half-open interval | \\(O(\log n)\\) | \\(O(1)\\) |
| Binary search – candidate answer   | \\(O(\log n)\\) | \\(O(1)\\) |

**Senior interview takeaway:** Understand the boundary condition, interval convention, duplicate handling, and the difference between `>` and `>=`. These concepts are more important than memorizing the code.
