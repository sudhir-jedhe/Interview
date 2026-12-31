***upperBound.md***

Your implementation of finding the **upper bound** in a sorted array using binary search is correct and efficient. Let's go through the logic, explain it, and ensure everything is clear.

### **Upper Bound Definition**

- The **upper bound** of a value `x` in a sorted array is the index of the **first element** that is strictly greater than `x`.
- If all elements are less than or equal to `x`, the **upper bound** is the length of the array.

### **Binary Search Explanation**

In the context of this problem, you are leveraging the power of binary search to find the upper bound. Binary search works by repeatedly dividing the search range in half, which allows for an **O(log n)** time complexity for the search, making it more efficient than a linear search.

### **Algorithm Steps**

1. **Initialize** `left` to 0 and `right` to the length of the array.
2. **Iterate** while `left` is less than `right`:
   - Calculate `mid` as the middle index of `left` and `right`.
   - If `arr[mid]` is **less than or equal to** `x`, move the `left` pointer to `mid + 1`, because any potential upper bound must be to the right of `mid`.
   - If `arr[mid]` is **greater than** `x`, move the `right` pointer to `mid`, because we may have found a potential upper bound and need to continue checking on the left side to find the smallest element greater than `x`.
3. Once the loop exits, **return `left`**, which will point to the smallest index where the element is greater than `x`.

### **Code Implementation**

```javascript
function upperBound(arr, x) {
    let left = 0;
    let right = arr.length;
  
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] <= x) {
            left = mid + 1;  // The element at mid is not greater than x, so move right
        } else {
            right = mid;  // We found a potential upper bound, so narrow the search to the left half
        }
    }
  
    return left;  // Left is the index of the first element greater than x
}
```

### **Example Usage**

```javascript
const arr = [1, 3, 5, 7, 9];

console.log(upperBound(arr, 5));  // Output: 3, since arr[3] = 7 is the smallest element greater than 5.
console.log(upperBound(arr, 4));  // Output: 2, since arr[2] = 5 is the smallest element greater than 4.
console.log(upperBound(arr, 9));  // Output: 5, because there's no element greater than 9, so the upper bound is the length of the array.
```

### **Output**

```
3   // arr[3] = 7, the smallest element > 5
2   // arr[2] = 5, the smallest element > 4
5   // No element > 9, so upper bound is arr.length (5)
```

### **Edge Cases**

1. **Array is empty**:
   - The algorithm handles this case implicitly since `left` is initialized to `0` and `right` is initialized to `arr.length` (which would be `0` for an empty array). This will immediately return `0`.
   - Example:

     ```javascript
     console.log(upperBound([], 5));  // Output: 0
     ```

2. **No elements greater than `x`**:
   - If the array consists of all elements that are less than or equal to `x`, the function will return `arr.length` (since no element is greater than `x`).
   - Example:

     ```javascript
     console.log(upperBound([1, 2, 3], 3));  // Output: 3 (no element greater than 3)
     ```

3. **All elements are greater than `x`**:
   - If `x` is smaller than the first element in the array, the upper bound will be `0`, as the smallest element will be the first element itself.
   - Example:

     ```javascript
     console.log(upperBound([1, 2, 3, 4], 0));  // Output: 0 (the first element, 1, is greater than 0)
     ```

### **Time Complexity**

- The time complexity of the binary search-based approach is **O(log n)**, where `n` is the number of elements in the array. This is much more efficient than a linear search approach (which would have a time complexity of **O(n)**).

### **Conclusion**

This implementation provides a fast and efficient way to find the upper bound of an element in a sorted array. By using binary search, the function can handle large arrays efficiently, making it ideal for problems involving sorted data.

# **Upper Bound in JavaScript – Senior Developer Interview Notes**

Your implementation is correct. It uses **binary search with a half-open interval&#x20;**`[left, right)` and runs in \\(O(\log n)\\).

Let's extend it with alternative approaches, related problems, and real-world interview scenarios.

## **1. Core implementation**

```javascript
function upperBound(arr, x) {
    let left = 0;
    let right = arr.length;

    while (left < right) {
        const mid = left + Math.floor((right - left) / 2);

        if (arr[mid] <= x) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return left;
}
```

**Why does it work?**

At every iteration:

- `arr[mid] <= x`: The current element cannot be the answer, so search right.
- `arr[mid] > x`: This could be the answer, so search left for an earlier qualifying element.
- When `left === right`, both pointers identify the first index where the value is greater than `x`.

## **2. Alternative approaches**

### **Approach 1: Linear search**

```javascript
function upperBoundLinear(arr, x) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > x) {
            return i;
        }
    }

    return arr.length;
}
```

- Time: \\(O(n)\\)
- Space: \\(O(1)\\)
- Best for small arrays or unsorted data when you need the first qualifying element in the existing order.

### **Approach 2: Binary search with a candidate answer**

```javascript
function upperBoundCandidate(arr, x) {
    let left = 0;
    let right = arr.length - 1;
    let answer = arr.length;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] > x) {
            answer = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return answer;
}
```

- Time: \\(O(\log n)\\)
- Space: \\(O(1)\\)
- Advantage: Explicitly maintains the best candidate found so far.
- Difference: Uses a closed interval `[left, right]` instead of `[left, right)`.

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

**ANSWER**

Lower bound finds the first element >= x. Upper bound finds the first element > x.

**2. Why do we initialize right to arr.length instead of arr.length - 1?**

**ANSWER**

We use a half-open interval [left, right). This allows arr.length to represent the valid insertion position when every element is <= x.

**3. Why do we use left < right instead of left <= right?**

**ANSWER**

The half-open interval becomes empty when left === right. At that point, left is the insertion position.

**4. What happens when duplicate values exist?**

**ANSWER**

Upper bound skips every duplicate equal to x and returns the index immediately after the last occurrence.

**5. How do you count occurrences of a number?**

**ANSWER**

Subtract lowerBound(arr, x) from upperBound(arr, x).

**6. What if the array is not sorted?**

**ANSWER**

Binary search is not valid. Sort a copy first, or use linear search if original order matters.

**7. Can upper bound return arr.length?**

**ANSWER**

Yes. It returns arr.length when no element is strictly greater than x.

**8. What is the space complexity?**

**ANSWER**

O(1) auxiliary space for the iterative implementation.

**9. How would you find the first element greater than or equal to x?**

**ANSWER**

Implement lower bound by changing the comparison to arr[mid] < x.

**10. How would you find the last element less than or equal to x?**

**ANSWER**

Calculate upperBound(arr, x) - 1. Check that the resulting index is non-negative.

**11. How would you search objects by timestamp?**

**ANSWER**

Use the same algorithm but compare arr[mid].timestamp with the target timestamp. Ensure the array is sorted by timestamp.

**12. Can binary search work on descending arrays?**

**ANSWER**

Yes, but the comparison directions must be reversed to match the descending order.

**13. Why is binary search O(log n)?**

**ANSWER**

Each iteration reduces the remaining search interval to approximately half its previous size.

**14. How would you avoid integer overflow in other languages?**

**ANSWER**

Calculate mid as left + floor((right - left) / 2), rather than (left + right) / 2.

**15. How would you test the implementation?**

**ANSWER**

Test empty arrays, all duplicates, values below and above the range, exact matches, missing values, and single-element arrays.

Hide all answers

## **6. Complexity summary**

| Approach                           | Time            | Space      |
| ---------------------------------- | --------------- | ---------- |
| Linear search                      | \\(O(n)\\)      | \\(O(1)\\) |
| Binary search – half-open interval | \\(O(\log n)\\) | \\(O(1)\\) |
| Binary search – candidate answer   | \\(O(\log n)\\) | \\(O(1)\\) |

**Senior interview takeaway:** Understand the boundary condition, interval convention, duplicate handling, and the difference between `>` and `>=`. These concepts are more important than memorizing the code.
