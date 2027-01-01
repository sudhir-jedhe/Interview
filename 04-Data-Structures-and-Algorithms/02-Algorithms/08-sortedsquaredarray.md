# **Sorted Squared Array**

## **1. Problem Statement**

Given an array of integers sorted in **non-decreasing order**, return a new array containing the square of every element, also sorted in non-decreasing order.

The input can contain negative numbers, positive numbers, and zero.

## **2. Input**

```javascript
arr = [-6, -4, 1, 2, 3, 5];
```

## **3. Output**

```javascript
[1, 4, 9, 16, 25, 36];
```

## **4. Explanation**

Squaring each element gives:

```javascript
[-6, -4, 1, 2, 3, 5]
          ↓
[36, 16, 1, 4, 9, 25]
```

The squared values are not necessarily sorted because negative numbers become positive.

After sorting:

```javascript
[1, 4, 9, 16, 25, 36];
```

## **5. Review of your implementations**

You have implemented two correct approaches.

### **Approach 1: Square and sort**

```javascript
function sortedSquaredArray(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * arr[i]);
  }

  return result.sort((a, b) => a - b);
}
```

**Complexity:**

- Time: O(N log N) — sorting dominates.
- Space: O(N) — result array.

**Advantages:**

- Simple and readable.
- Easy to implement.
- Good when input size is small.

**Disadvantage:** It performs an additional sorting operation even though the input is already sorted.

### **Approach 2: Two pointers — optimized**

Recommended

Your second implementation uses the correct optimized approach.

```javascript
function sortedSquaredArray(arr) {
  const result = new Array(arr.length);

  let start = 0;
  let end = arr.length - 1;
  let k = arr.length - 1;

  while (start <= end) {
    const leftSquare = arr[start] * arr[start];
    const rightSquare = arr[end] * arr[end];

    if (leftSquare > rightSquare) {
      result[k] = leftSquare;
      start++;
    } else {
      result[k] = rightSquare;
      end--;
    }

    k--;
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Space: O(N) for the output array.
- Auxiliary space: O(1), excluding output.

## **6. How the two-pointer approach works**

The key observation:

Because the input is sorted, the largest absolute value must be at either the left or right end.

Therefore, we fill the result array **from right to left**, placing the largest square first.

**Dry run**

Input:

```javascript
[-7, -5, -4, 3, 6, 8, 9];
```

Initial state

start = 0

end = 6

k = 6

Result array, initially empty

\_

\_

\_

\_

\_

\_

\_

**1**

9² is larger

Compare -7 and 9 → place 49 at index 6

**2**

(-7)² is larger

Compare -7 and 8 → place 64 at index 5

**3**

8² is larger

Compare -5 and 8 → place 64 at index 4

**4**

6² is larger

Compare -5 and 6 → place 36 at index 3

**5**

(-5)² is larger

Compare -5 and 3 → place 25 at index 2

**6**

3² is larger

Compare -4 and 3 → place 16 at index 1

**7**

Remaining element

Compare -4 and - → place 16 at index 0

Final result

**9**

**16**

**25**

**36**

**49**

**64**

**81**

The final output is:

```javascript
[9, 16, 25, 36, 49, 64, 81];
```

## **7. Alternative approaches**

| Approach                       | Time       | Space |
| ------------------------------ | ---------- | ----- |
| Square + sort                  | O(N log N) | O(N)  |
| Two pointers                   | O(N)       | O(N)  |
| Two pointers + in-place output | O(N)       | O(N)  |

The third approach is essentially the optimized solution, but the output array is still required. We should not overwrite the original input because doing so can destroy values that have not yet been processed.

## **8. Important edge cases**

| Input          | Output        |
| -------------- | ------------- |
| `[1]`          | `[1]`         |
| `[-5]`         | `[25]`        |
| `[-3, -2, -1]` | `[1, 4, 9]`   |
| `[1, 2, 3]`    | `[1, 4, 9]`   |
| `[-2, 0, 2]`   | `[0, 4, 4]`   |
| `[-4, -4, 2]`  | `[4, 16, 16]` |

## **9. Senior interview follow-up questions**

1. Return the sorted squared array without using `sort()`.
2. Return the original indices along with the squared values.
3. Handle an input array that is not sorted.
4. Return only the K largest squared values.
5. Find the smallest squared value without creating another array.
6. Handle very large integers using JavaScript `BigInt`.
7. Modify the algorithm to return absolute values in sorted order.
8. Can you solve it using binary search to find the negative/positive boundary?
9. What happens when the input contains duplicate values?
10. How would you process a very large sorted array in chunks?

**Interview takeaway:** Your O(N) two-pointer implementation is the optimal standard solution. The most important insight is that the largest square is always found at one of the two ends of a sorted integer array.

# **Sorted Squared Array — 10 Advanced Interview Variations**

We'll use the two-pointer technique as the foundation and explore how the algorithm changes for each requirement.

## **1. Return the sorted squared array without using&#x20;**`sort()`

**Problem Statement:** Given a sorted integer array, square each number and return the squared values in sorted order without calling JavaScript's `sort()`.

**Input**

```javascript
[-7, -5, -4, 3, 6, 8, 9];
```

**Output**

```javascript
[9, 16, 25, 36, 49, 64, 81];
```

**Explanation**

The largest square must come from either the leftmost or rightmost element. Compare both squares and fill the result from right to left.

```javascript
function sortedSquaredArray(arr) {
  const result = new Array(arr.length);

  let left = 0;
  let right = arr.length - 1;
  let index = arr.length - 1;

  while (left <= right) {
    const leftSquare = arr[left] ** 2;
    const rightSquare = arr[right] ** 2;

    if (leftSquare > rightSquare) {
      result[index] = leftSquare;
      left++;
    } else {
      result[index] = rightSquare;
      right--;
    }

    index--;
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Space: O(N) output, O(1) auxiliary.

## **2. Return original indices along with squared values**

**Problem Statement:** Return each squared value together with its original index, maintaining ascending order of squared values.

**Input**

```javascript
[-7, -5, -4, 3, 6];
```

**Output**

```javascript
[
  { value: 9, index: 3 },
  { value: 16, index: 2 },
  { value: 25, index: 1 },
  { value: 36, index: 4 },
  { value: 49, index: 0 },
];
```

**Explanation**

Instead of storing only the square, store an object containing the square and original index.

```javascript
function sortedSquaredArrayWithIndices(arr) {
  const result = new Array(arr.length);

  let left = 0;
  let right = arr.length - 1;
  let index = arr.length - 1;

  while (left <= right) {
    const leftSquare = arr[left] ** 2;
    const rightSquare = arr[right] ** 2;

    if (leftSquare > rightSquare) {
      result[index--] = {
        value: leftSquare,
        index: left,
      };
      left++;
    } else {
      result[index--] = {
        value: rightSquare,
        index: right,
      };
      right--;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Space: O(N)

**Interview follow-up:** What if two values have the same square?

Both entries must be preserved because they have different original indices.

## **3. Handle an input array that is not sorted**

**Problem Statement:** Given an unsorted integer array, return its squared values in ascending order.

**Input**

```javascript
[4, -7, 2, -3, 1];
```

**Output**

```javascript
[1, 4, 9, 16, 49];
```

**Explanation**

The two-pointer approach requires sorted input. We have two choices:

**Approach A: Square and sort**

```javascript
function sortedSquaredArray(arr) {
  return arr.map((value) => value * value).sort((a, b) => a - b);
}
```

**Approach B: Sort first, then use two pointers**

```javascript
function sortedSquaredArray(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const result = new Array(arr.length);

  let left = 0;
  let right = sorted.length - 1;

  for (let i = sorted.length - 1; i >= 0; i--) {
    const l = sorted[left] ** 2;
    const r = sorted[right] ** 2;

    if (l > r) {
      result[i] = l;
      left++;
    } else {
      result[i] = r;
      right--;
    }
  }

  return result;
}
```

**Complexity:**

| Approach            | Time       | Space |
| ------------------- | ---------- | ----- |
| Square + sort       | O(N log N) | O(N)  |
| Sort + two pointers | O(N log N) | O(N)  |

Both have the same asymptotic complexity. Approach A is simpler.

## **4. Return only the K largest squared values**

**Problem Statement:** Given a sorted integer array and K, return the K largest squared values in descending order.

**Input**

```javascript
arr = [-10, -7, -3, 2, 5, 8];
k = 3;
```

**Output**

```javascript
[100, 64, 49];
```

**Explanation**

The largest square is always at one of the two ends. We can repeatedly select the larger square.

```javascript
function kLargestSquaredValues(arr, k) {
  if (!Number.isInteger(k) || k < 0 || k > arr.length) {
    throw new Error("Invalid k");
  }

  const result = [];

  let left = 0;
  let right = arr.length - 1;

  while (result.length < k) {
    const l = arr[left] ** 2;
    const r = arr[right] ** 2;

    if (l > r) {
      result.push(l);
      left++;
    } else {
      result.push(r);
      right--;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(K)
- Space: O(K) output.

**Important:** This returns descending order. If ascending output is required, reverse the result, adding O(K) time.

## **5. Find the smallest squared value without creating another array**

**Problem Statement:** Find the minimum square of an element without creating an additional array.

**Input**

```javascript
[-8, -5, -2, 3, 7];
```

**Output**

```javascript
4;
```

**Explanation**

The minimum square is the square of the value closest to zero.

We can use two pointers and compare absolute values.

```javascript
function smallestSquaredValue(arr) {
  let left = 0;
  let right = arr.length - 1;
  let minimum = Infinity;

  while (left <= right) {
    const leftAbs = Math.abs(arr[left]);
    const rightAbs = Math.abs(arr[right]);

    if (leftAbs < rightAbs) {
      minimum = Math.min(minimum, leftAbs ** 2);
      left++;
    } else {
      minimum = Math.min(minimum, rightAbs ** 2);
      right--;
    }
  }

  return minimum;
}
```

**A simpler optimized solution:**

Because the array is sorted, the minimum absolute value must be at the negative/positive boundary.

```javascript
function smallestSquaredValue(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] < 0) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  let minimum = Infinity;

  if (left < arr.length) {
    minimum = Math.min(minimum, arr[left] ** 2);
  }

  if (left > 0) {
    minimum = Math.min(minimum, arr[left - 1] ** 2);
  }

  return minimum;
}
```

**Complexity:**

- Binary search: O(log N) time.
- Space: O(1).

## **6. Handle very large integers using JavaScript BigInt**

**Problem Statement:** Square integers that might exceed JavaScript's safe integer precision.

JavaScript `Number` cannot represent every integer exactly beyond `Number.MAX_SAFE_INTEGER`.

**Input**

```javascript
const arr = [-9007199254740993n, -5n, 3n, 9007199254740995n];
```

**Output**

A sorted array of exact BigInt squares.

**Explanation**

Use `BigInt` throughout. Do not mix BigInt and Number in arithmetic.

```javascript
function sortedSquaredArrayBigInt(arr) {
  const result = new Array(arr.length);

  let left = 0;
  let right = arr.length - 1;

  for (let i = arr.length - 1; i >= 0; i--) {
    const leftSquare = arr[left] * arr[left];
    const rightSquare = arr[right] * arr[right];

    if (leftSquare > rightSquare) {
      result[i] = leftSquare;
      left++;
    } else {
      result[i] = rightSquare;
      right--;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(N) BigInt arithmetic operations.
- Space: O(N).

Note that BigInt arithmetic takes time dependent on the number of digits, so O(N) counts operations rather than individual bit operations.

For JSON serialization:

```javascript
const output = sortedSquaredArrayBigInt(arr).map((value) => value.toString());
```

## **7. Return absolute values in sorted order**

**Problem Statement:** Given a sorted integer array, return the absolute values in ascending order.

**Input**

```javascript
[-8, -5, -2, 3, 7];
```

**Output**

```javascript
[2, 3, 5, 7, 8];
```

**Explanation**

The absolute value measures the distance from zero. Negative and positive values can have the same distance.

\\(|x|\\)

\\(\lvert \text{-5} \rvert = \text{5}\\)

|x| = −xDistance from 0-6-5-4-3-2-10123456xDrag the point left or right

Give feedback

Use two pointers to compare absolute values and fill from right to left.

```javascript
function sortedAbsoluteArray(arr) {
  const result = new Array(arr.length);

  let left = 0;
  let right = arr.length - 1;

  for (let i = arr.length - 1; i >= 0; i--) {
    const l = Math.abs(arr[left]);
    const r = Math.abs(arr[right]);

    if (l > r) {
      result[i] = l;
      left++;
    } else {
      result[i] = r;
      right--;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Space: O(N)

## **8. Use binary search to find the negative/positive boundary**

**Problem Statement:** Find the first non-negative element in a sorted integer array using binary search.

**Input**

```javascript
[-9, -6, -3, 0, 2, 5, 8];
```

**Output**

```javascript
3;
```

The index of the first non-negative element is 3.

**Explanation**

We search for the first index where the element is greater than or equal to zero.

```javascript
function findNonNegativeBoundary(arr) {
  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] < 0) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
```

Now we can use this boundary to produce sorted squares by merging two sequences.

```javascript
function sortedSquaredArray(arr) {
  const result = [];

  const boundary = findNonNegativeBoundary(arr);

  let left = boundary - 1;
  let right = boundary;

  while (left >= 0 && right < arr.length) {
    const l = arr[left] ** 2;
    const r = arr[right] ** 2;

    if (l <= r) {
      result.push(l);
      left--;
    } else {
      result.push(r);
      right++;
    }
  }

  while (left >= 0) {
    result.push(arr[left] ** 2);
    left--;
  }

  while (right < arr.length) {
    result.push(arr[right] ** 2);
    right++;
  }

  return result;
}
```

**Complexity:**

- Binary search: O(log N)
- Merge: O(N)
- Total: O(N)
- Space: O(N) output.

**Interview insight:** Binary search locates the split, and two pointers merge the negative side (traversed backwards) with the non-negative side (traversed forwards).

## **9. What happens when the input contains duplicate values?**

**Problem Statement:** Preserve all duplicate values and return every squared value in sorted order.

**Input**

```javascript
[-4, -2, -2, 0, 2, 4];
```

**Output**

```javascript
[0, 4, 4, 4, 16, 16];
```

**Explanation**

Duplicates must not be removed. Every input element contributes exactly one output element.

The standard two-pointer algorithm already handles duplicates correctly.

```javascript
function sortedSquaredArray(arr) {
  const result = new Array(arr.length);

  let left = 0;
  let right = arr.length - 1;

  for (let i = arr.length - 1; i >= 0; i--) {
    const l = arr[left] ** 2;
    const r = arr[right] ** 2;

    if (l > r) {
      result[i] = l;
      left++;
    } else {
      result[i] = r;
      right--;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(N)
- Space: O(N)

**Senior interview follow-up:** If asked for unique squared values instead, remove adjacent duplicates from the completed sorted result, or skip duplicate output values while constructing it. The output size then depends on the number of distinct squares.

## **10. Process a very large sorted array in chunks**

**Problem Statement:** Process a sorted array that is too large to load entirely into memory.

For example, the input may arrive as sorted chunks from a file or stream.

**Input chunks**

```javascript
[-9, -5, -2][(0, 3, 7)][(8, 10, 12)];
```

**Expected output**

```javascript
[0, 4, 9, 25, 49, 64, 81, 100, 144];
```

**Explanation**

There are two important scenarios:

**Scenario A: The complete sorted array is already available**

Process it in chunks using the same two-pointer algorithm. However, if you need the complete output in memory, the output still requires O(N) space.

**Scenario B: The input is delivered as sorted chunks**

Each chunk can be squared and sorted independently, but simply concatenating those results is not sufficient. You must merge the sorted outputs.

A practical approach is:

1. Square and sort each chunk.
2. Keep each sorted chunk available as an iterator.
3. Use a min-heap to merge the chunks.
4. Emit values as they become available.

Here is a simple implementation using a min-heap.

```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }

  push(value) {
    this.heap.push(value);

    let i = this.heap.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (this.heap[parent].value <= value.value) break;

      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];

      i = parent;
    }
  }

  pop() {
    if (this.heap.length === 0) return null;

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0) {
      this.heap[0] = last;

      let i = 0;

      while (true) {
        let smallest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (
          left < this.heap.length &&
          this.heap[left].value < this.heap[smallest].value
        ) {
          smallest = left;
        }

        if (
          right < this.heap.length &&
          this.heap[right].value < this.heap[smallest].value
        ) {
          smallest = right;
        }

        if (smallest === i) break;

        [this.heap[i], this.heap[smallest]] = [
          this.heap[smallest],
          this.heap[i],
        ];

        i = smallest;
      }
    }

    return min;
  }

  get size() {
    return this.heap.length;
  }
}

function mergeSortedChunks(chunks) {
  const heap = new MinHeap();
  const result = [];

  // Square and sort each chunk.
  const sortedChunks = chunks.map((chunk) =>
    chunk.map((x) => x * x).sort((a, b) => a - b),
  );

  // Add the first element of each chunk.
  sortedChunks.forEach((chunk, chunkIndex) => {
    if (chunk.length > 0) {
      heap.push({
        value: chunk[0],
        chunkIndex,
        index: 0,
      });
    }
  });

  while (heap.size > 0) {
    const current = heap.pop();

    result.push(current.value);

    const nextIndex = current.index + 1;
    const chunk = sortedChunks[current.chunkIndex];

    if (nextIndex < chunk.length) {
      heap.push({
        value: chunk[nextIndex],
        chunkIndex: current.chunkIndex,
        index: nextIndex,
      });
    }
  }

  return result;
}
```

**Complexity:**

Let:

- N = total number of elements.
- M = number of chunks.

| Operation              | Complexity                                 |
| ---------------------- | ------------------------------------------ |
| Square and sort chunks | Depends on chunk sizes; at most O(N log N) |
| Heap merge             | O(N log M)                                 |
| Heap space             | O(M)                                       |
| Output space           | O(N)                                       |

For a truly memory-constrained system, write emitted results to a file or downstream stream rather than accumulating `result`.

**Important senior-level observation:** If chunks are consecutive ranges from the original sorted array, their squared outputs are not necessarily globally ordered. For example, the negative chunk and positive chunk can overlap in square values. That is why merging is necessary.

## **Final complexity comparison**

| Variation                         | Time                           | Space                                     |
| --------------------------------- | ------------------------------ | ----------------------------------------- |
| 1. Without sort                   | O(N)                           | O(N)                                      |
| 2. With original indices          | O(N)                           | O(N)                                      |
| 3. Unsorted input                 | O(N log N)                     | O(N)                                      |
| 4. K largest                      | O(K)                           | O(K)                                      |
| 5. Smallest square                | O(log N)                       | O(1)                                      |
| 6. BigInt                         | O(N) arithmetic operations     | O(N)                                      |
| 7. Absolute values                | O(N)                           | O(N)                                      |
| 8. Binary-search boundary + merge | O(N)                           | O(N)                                      |
| 9. Duplicates                     | O(N)                           | O(N)                                      |
| 10. Chunk merge                   | O(N log M) after chunk sorting | O(M) heap, excluding output/chunk storage |

## **Key interview takeaways**

1. **Two pointers:** Use when the input is sorted and the largest or smallest candidates are at the ends.
2. **Binary search:** Useful for finding the boundary between negative and non-negative values.
3. **Heap:** Useful when merging multiple sorted sequences or retrieving a limited number of extreme values.
4. **BigInt:** Necessary when integer precision exceeds JavaScript's safe `Number` range.
5. **Duplicates:** Preserve them unless the problem explicitly requests unique values.
6. **Streaming:** Separate computation from output storage when processing very large datasets.
