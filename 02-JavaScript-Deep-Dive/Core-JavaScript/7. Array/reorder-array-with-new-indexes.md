***reorder-array-with-new-indexes.md***

Your goal is to reorder the array `A` based on the indices provided by array `B`. Here’s a breakdown of the three approaches you presented:

### **1. Approach with swapping elements until the array is sorted**

This approach swaps elements in `A` based on the order specified in `B`, modifying both `A` and `B` until all elements are in their new positions.

```javascript
function sort(items, newOrder) {
  for (let i = 0; i < newOrder.length; i++) {
    while (newOrder[i] !== i) {
      swap(items, i, newOrder[i]);
      swap(newOrder, i, newOrder[i]);
    }
  }
}

function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
```

### **Explanation:**

- This approach uses a `while` loop to check if the element at index `i` is already in the correct position as per `newOrder[i]`. If not, it swaps both the values in `items` and their corresponding indices in `newOrder`.
- The loop keeps swapping until the element is in its final position.

### **2. Approach using `sort()` method**

This solution uses the `sort()` method on `items` and sorts the elements based on their corresponding indices in `newOrder`.

```javascript
function sort(items, newOrder) {
  items.sort(function (a, b) {
    let x = items.indexOf(a);
    let y = items.indexOf(b);
    return newOrder[x] - newOrder[y];
  });
}
```

### **Explanation:**

- This method uses `Array.prototype.sort()` and compares the indices of each element (`a` and `b`) in `items` to order them according to their corresponding index in `newOrder`.
- **Note:** Using `indexOf` inside the `sort()` function can be inefficient for large arrays since it requires traversing the array to find the index of each element, making the sorting operation O(n²).

### **3. Approach with swapping values directly**

This method swaps elements and their corresponding positions directly, modifying `items` and `newOrder` in place.

```javascript
function sort(items, newOrder) {
  for (let i = 0; i < newOrder.length; i++) {
    const indexToPut = newOrder[i];
    const val = items[i];
    const temp = items[indexToPut];
    items[indexToPut] = val;
    items[i] = temp;

    const tempTwo = newOrder[i];
    newOrder[i] = newOrder[indexToPut];
    newOrder[indexToPut] = tempTwo;
  }
  return items;
}
```

### **Explanation:**

- This approach directly swaps the values in `items` based on the indices provided in `newOrder`.
- Each value from `items[i]` is moved to `newOrder[i]` using a `swap` and vice versa.
- The `newOrder` array itself is also modified so that the indices match the new order, making it possible to continue the process for subsequent iterations.

---

### **Example Input and Output**

Given:

```javascript
const A = ["A", "B", "C", "D", "E", "F"];
const B = [1, 5, 4, 3, 2, 0];
```

Expected output (after sorting `A` based on `B`):

```javascript
console.log(sort(A, B));  // ['F', 'A', 'E', 'D', 'C', 'B']
```

### **Test with Approach 3 (Direct Swapping)**

```javascript
let A = ["A", "B", "C", "D", "E", "F"];
let B = [1, 5, 4, 3, 2, 0];

function sort(items, newOrder) {
  for (let i = 0; i < newOrder.length; i++) {
    const indexToPut = newOrder[i];
    const val = items[i];
    const temp = items[indexToPut];
    items[indexToPut] = val;
    items[i] = temp;

    const tempTwo = newOrder[i];
    newOrder[i] = newOrder[indexToPut];
    newOrder[indexToPut] = tempTwo;
  }
  return items;
}

console.log(sort(A, B)); // Output: ['F', 'A', 'E', 'D', 'C', 'B']
```

### **Conclusion**

- Approach 1 (`swap` loop) and Approach 3 (direct swaps) are both valid, but Approach 3 is more direct and efficient as it minimizes extra operations.
- Approach 2 (using `sort()` and `indexOf()`) can be simpler but is inefficient for large arrays due to the O(n²) complexity.

Approach 3 (direct swapping) would be the recommended choice for performance and clarity.

Your problem is an important **permutation-based array reordering** problem. All three approaches attempt to place each element of `A` at the destination index specified by `B`.

However, there is an important correction: **Approach 1 is the correct in-place cycle-swapping approach, but Approach 3 as written is not generally correct.** It can swap elements that are already in their final positions.

Let's understand the problem and compare the approaches.

# **1. Understand the problem**

Given:

```javascript
const A = ["A", "B", "C", "D", "E", "F"];
const B = [1, 5, 4, 3, 2, 0];
```

Interpretation:

- `A[0]` should move to index `1`.
- `A[1]` should move to index `5`.
- `A[2]` should move to index `4`.
- `A[3]` should move to index `3`.
- `A[4]` should move to index `2`.
- `A[5]` should move to index `0`.

The mapping is:

| Original element | Original index | New index |
| ---------------- | -------------- | --------- |
| A                | 0              | 1         |
| B                | 1              | 5         |
| C                | 2              | 4         |
| D                | 3              | 3         |
| E                | 4              | 2         |
| F                | 5              | 0         |

Expected output

```javascript
["F", "A", "E", "D", "C", "B"]
```

Mathematically:

\\[ result[B[i]] = A[i] \\]

This equation is the key to solving the problem.

# **2. Approach 1: In-place swapping using cycles**

Your first approach is correct, assuming `B` is a valid permutation of indices from `0` to `n - 1`.

```javascript
function reorderArray(items, newOrder) {
  for (let i = 0; i < newOrder.length; i++) {
    while (newOrder[i] !== i) {
      const target = newOrder[i];

      [items[i], items[target]] = [items[target], items[i]];
      [newOrder[i], newOrder[target]] = [
        newOrder[target],
        newOrder[i]
      ];
    }
  }

  return items;
}
```

### **Dry run**

Initial state:

```javascript
A = ["A", "B", "C", "D", "E", "F"];
B = [1, 5, 4, 3, 2, 0];
```

At index 0:

```javascript
B[0] = 1;
```

Swap index 0 and index 1 in both arrays:

```javascript
A = ["B", "A", "C", "D", "E", "F"];
B = [5, 1, 4, 3, 2, 0];
```

Now `B[0] = 5`.

Swap index 0 and index 5:

```javascript
A = ["F", "A", "C", "D", "E", "B"];
B = [0, 1, 4, 3, 2, 5];
```

Now `B[0] = 0`, so index 0 is correctly positioned.

Continue with index 2:

```javascript
A = ["F", "A", "E", "D", "C", "B"];
B = [0, 1, 2, 3, 4, 5];
```

All indices are now in their correct positions.

**Complexity:**

- Time: O(n), because each swap resolves a position in a permutation cycle.
- Auxiliary space: O(1).
- Mutates both `items` and `newOrder`.

# **3. Approach 2: Using&#x20;**`sort()`

Your implementation:

```javascript
function reorderArray(items, newOrder) {
  items.sort((a, b) => {
    const x = items.indexOf(a);
    const y = items.indexOf(b);

    return newOrder[x] - newOrder[y];
  });

  return items;
}
```

This approach has a serious problem beyond performance.

**Problem:&#x20;**`indexOf()`**&#x20;fails when array values are duplicated.**

Example:

```javascript
const A = ["A", "B", "A", "C"];
const B = [2, 0, 3, 1];
```

`indexOf("A")` always returns `0`, so it cannot distinguish the two `"A"` elements.

There is also a problem with looking up indexes inside a comparator: `sort()` rearranges the same array while sorting, so `indexOf()` can return different positions during the sort.

### **Correct alternative: Sort original indexes**

If you want to use sorting, sort the original indexes rather than searching for element values.

```javascript
function reorderUsingSort(items, newOrder) {
  const indexes = items.map((_, index) => index);

  indexes.sort((a, b) => newOrder[a] - newOrder[b]);

  return indexes.map(index => items[index]);
}

const A = ["A", "B", "C", "D", "E", "F"];
const B = [1, 5, 4, 3, 2, 0];

console.log(reorderUsingSort(A, B));
// ["F", "A", "E", "D", "C", "B"]
```

This works even if the values in `A` are duplicated, provided `B` is a valid permutation.

**Complexity:**

- Time: O(n log n).
- Extra space: O(n).
- Does not mutate the original arrays.

This is correct, but slower than the cycle-swapping approach.

# **4. Approach 3: Direct swapping**

Your third implementation is not correct for every valid permutation.

The problem is that it always performs a swap, even when the current index is already correctly positioned.

For example:

```javascript
const A = ["A", "B", "C"];
const B = [1, 0, 2];
```

Expected:

```javascript
["B", "A", "C"]
```

But unconditional swapping can undo a previously completed placement.

**Correction:** Use a `while` loop and continue swapping until the current index reaches its final position. This is essentially Approach 1.

```javascript
function reorderArray(items, newOrder) {
  for (let i = 0; i < items.length; i++) {
    while (newOrder[i] !== i) {
      const target = newOrder[i];

      [items[i], items[target]] = [items[target], items[i]];
      [newOrder[i], newOrder[target]] = [
        newOrder[target],
        newOrder[i]
      ];
    }
  }

  return items;
}
```

There is no need to maintain two separate implementations for Approach 1 and Approach 3. They should be treated as the same cycle-swapping strategy.

# **5. Approach 4: Create a new array using destination indexes**

Simplest recommended solution

If you don't need to modify the original array, this is the easiest approach to understand.

```javascript
function reorderArray(items, newOrder) {
  const result = new Array(items.length);

  for (let i = 0; i < items.length; i++) {
    result[newOrder[i]] = items[i];
  }

  return result;
}

const A = ["A", "B", "C", "D", "E", "F"];
const B = [1, 5, 4, 3, 2, 0];

console.log(reorderArray(A, B));
// ["F", "A", "E", "D", "C", "B"]
```

### **Dry run**

| i   | A[i] | B[i] | Assignment        |
| --- | ---- | ---- | ----------------- |
| 0   | A    | 1    | `result[1] = "A"` |
| 1   | B    | 5    | `result[5] = "B"` |
| 2   | C    | 4    | `result[4] = "C"` |
| 3   | D    | 3    | `result[3] = "D"` |
| 4   | E    | 2    | `result[2] = "E"` |
| 5   | F    | 0    | `result[0] = "F"` |

Final:

```javascript
["F", "A", "E", "D", "C", "B"]
```

**Complexity:**

- Time: O(n).
- Extra space: O(n).
- Mutates original: No.

# **6. Approach 5: Using&#x20;**`reduce()`

You can also implement the destination-index mapping using `reduce()`.

```javascript
function reorderUsingReduce(items, newOrder) {
  return items.reduce((result, item, index) => {
    result[newOrder[index]] = item;
    return result;
  }, new Array(items.length));
}
```

This is functionally equivalent to Approach 4.

- Time: O(n).
- Extra space: O(n).
- Does not mutate the input arrays.

# **7. Understanding permutation cycles**

This is the deeper concept interviewers may ask about.

Consider:

```javascript
A = ["A", "B", "C", "D"];
B = [1, 2, 3, 0];
```

The mapping is:

```plaintext
A: 0 → 1
B: 1 → 2
C: 2 → 3
D: 3 → 0
```

This forms one cycle:

## **Permutation cycle**

**A**

Index 0

**B**

Index 1

**C**

Index 2

**D**

Index 3

A → index 1 → B → index 2 → C → index 3 → D → index 0 → A

The cycle-swapping algorithm resolves each cycle without creating another array.

A permutation may contain:

- One large cycle.
- Several smaller cycles.
- Fixed positions where `B[i] === i`.

The number of swaps needed is:

\\[ \text{swaps} = n - \text{number of cycles} \\]

Here, there are four elements and one cycle, so:

\\[ 4 - 1 = 3 \text{ swaps} \\]

This explains why the in-place approach takes O(n) time.

# **8. Input validation**

All the approaches above assume that `newOrder` is a valid permutation.

For example, this is valid:

```javascript
[1, 3, 0, 2]
```

Every index from `0` to `n - 1` appears exactly once.

This is invalid:

```javascript
[1, 1, 0, 2]
```

Index `1` appears twice, and index `3` is missing.

A reusable validation function:

```javascript
function isValidPermutation(order, n) {
  if (!Array.isArray(order) || order.length !== n) {
    return false;
  }

  const seen = new Set();

  for (const index of order) {
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= n ||
      seen.has(index)
    ) {
      return false;
    }

    seen.add(index);
  }

  return true;
}
```

You can use it before reordering:

```javascript
function reorderArray(items, newOrder) {
  if (!isValidPermutation(newOrder, items.length)) {
    throw new Error("Invalid permutation");
  }

  const result = new Array(items.length);

  for (let i = 0; i < items.length; i++) {
    result[newOrder[i]] = items[i];
  }

  return result;
}
```

This validation takes O(n) time and O(n) extra space.

# **9. Important variations interviewers may ask**

**Variation 1: What if B contains the new index for each element?**

That is our current problem:

```javascript
result[B[i]] = A[i];
```

**Variation 2: What if B contains the original index for each new position?**

The interpretation changes:

```javascript
result[i] = A[B[i]];
```

For example:

```javascript
const A = ["A", "B", "C", "D"];
const B = [2, 0, 3, 1];

const result = B.map(index => A[index]);

console.log(result);
// ["C", "A", "D", "B"]
```

These two problems look similar but have different mapping directions. Always clarify this with the interviewer.

# **10. Approach comparison**

| Approach                  | Time       | Extra space | Mutates input |
| ------------------------- | ---------- | ----------- | ------------- |
| Cycle swapping            | O(n)       | O(1)        | Both arrays   |
| `sort()` with `indexOf()` | Unreliable | —           | Yes           |
| Sorting original indexes  | O(n log n) | O(n)        | No            |
| Destination-index array   | O(n)       | O(n)        | No            |
| `reduce()`                | O(n)       | O(n)        | No            |

**My recommendation:**

- For a simple and readable solution: use destination-index mapping.
- For an in-place interview challenge: use cycle swapping.
- For advanced algorithm discussions: explain permutation cycles and the relationship between swaps and cycle count.

# **11. Senior JavaScript interview questions**

**Interview practice**

0/16 revealed

1.Why is result[B[i]] = A[i] used?

2.What is a permutation?

3.Why must B contain unique indexes?

4.Why is the cycle-swapping approach O(n)?

5.Why does the cycle-swapping solution modify B?

6.What happens if B[i] === i?

7.Why is the unconditional swapping approach incorrect?

8.Why is indexOf() inside sort() problematic?

9.Can the destination-index approach handle duplicate values in A?

10.What is the difference between result[B[i]] = A[i] and result[i] = A[B[i]]?

11.How can you reorder without modifying either input array?

12.How can you reorder in O(1) auxiliary space?

13.How many swaps are needed for a permutation?

14.How would you validate the mapping?

15.What if the array contains objects with duplicate IDs?

16.How would you handle this operation in React state?

Reveal all answers

## **Final interview takeaway**

The most important formula to remember is:

\\[ \boxed{result[B[i]] = A[i]} \\]

Understand the difference between **destination mapping, source mapping, and permutation cycles**. These concepts are useful in array reordering, shuffling, scheduling, and rearranging records without losing their original relationships.
