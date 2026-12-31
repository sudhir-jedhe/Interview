### Standard Approach (New Array)

Use two pointers (`i` and `j`) to compare elements from the start of each array and push the smaller value into a new result array.

```javascript
function mergeSortedArrays(arr1, arr2) {
  let i = 0;
  let j = 0;
  const merged = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  // Append any leftover elements from either array
  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

// Example:
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]

```

* **Time Complexity:** $O(n + m)$
* **Space Complexity:** $O(n + m)$

---

### In-Place Approach (LeetCode #88 Variation)

When `nums1` has trailing placeholder zeros to accommodate `nums2`, populate `nums1` from the back so you do not overwrite unprocessed elements.

```javascript
function mergeInPlace(nums1, m, nums2, n) {
  let p1 = m - 1;        // Last valid element in nums1
  let p2 = n - 1;        // Last element in nums2
  let write = m + n - 1; // End of nums1 buffer

  while (p2 >= 0) {
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[write] = nums1[p1];
      p1--;
    } else {
      nums1[write] = nums2[p2];
      p2--;
    }
    write--;
  }
}

// Example:
const nums1 = [1, 2, 3, 0, 0, 0];
mergeInPlace(nums1, 3, [2, 5, 6], 3);
console.log(nums1); // [1, 2, 2, 3, 5, 6]

```

* **Time Complexity:** $O(m + n)$
* **Space Complexity:** $O(1)$

Show how to merge two sorted arrays of objects in JavaScript based on a numeric or date property.

To merge two sorted arrays of objects in JavaScript, adapt the **two-pointer approach** by comparing a extracted sort key (numeric value or timestamp) instead of raw primitives.

### General-Purpose Key Selector (Numeric & Date)

Passing a `keySelector` function lets the same linear-time merge handle numbers, `Date` instances, or ISO date strings cleanly.

```javascript
function mergeSortedObjects(arr1, arr2, keySelector) {
  let i = 0;
  let j = 0;
  const merged = [];

  while (i < arr1.length && j < arr2.length) {
    // Use <= to preserve stability (arr1 items come first on ties)
    if (keySelector(arr1[i]) <= keySelector(arr2[j])) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

```

* **Time Complexity:** $O(n + m)$, assuming `keySelector` runs in $O(1)$ time.
* **Space Complexity:** $O(n + m)$ for the new array of object references (objects are not cloned).

---

### Usage Examples

**1. By a Numeric Property**

```javascript
const batchA = [{ id: 1, score: 10 }, { id: 3, score: 35 }];
const batchB = [{ id: 2, score: 20 }, { id: 4, score: 35 }];

const byScore = mergeSortedObjects(batchA, batchB, (item) => item.score);
// Result: [{ id: 1, score: 10 }, { id: 2, score: 20 }, { id: 3, score: 35 }, { id: 4, score: 35 }]

```

**2. By a Date Property (`Date` objects or ISO strings)**
Convert dates to numeric epoch milliseconds with `.getTime()` or `Date.parse()` so comparisons stay fast and reliable.

```javascript
const logs1 = [
  { event: "start", createdAt: new Date("2026-12-10T09:00:00Z") },
  { event: "end", createdAt: new Date("2026-12-10T11:00:00Z") },
];
const logs2 = [
  { event: "ping", createdAt: new Date("2026-12-10T10:00:00Z") },
];

// For Date objects:
const mergedDates = mergeSortedObjects(logs1, logs2, (item) => item.createdAt.getTime());

// For ISO 8601 strings (e.g., "2026-12-10T09:00:00Z"):
// Use Date.parse(item.createdAt) — or compare ISO strings directly with <=

```

> **Performance tip:** If your `keySelector` parses strings (like `Date.parse`), pre-compute or cache the numeric keys before the loop if the arrays are very large so `Date.parse` isn't called repeatedly on the same element across comparisons.
Show how to merge two sorted arrays of objects in JavaScript while deduplicating items that share the same ID.

To merge two sorted arrays of objects while deduplicating by `id`, combine the **two-pointer approach** with a `Set` to track seen IDs in $O(n + m)$ time.

### Implementation (Keep First Occurrence)

Because both arrays are already sorted, the first time you encounter an `id` during the two-pointer pass, it is guaranteed to be the earlier (or equal) record in sort order.

```javascript
function mergeAndDedupeObjects(arr1, arr2, keySelector, idSelector = (item) => item.id) {
  let i = 0;
  let j = 0;
  const merged = [];
  const seenIds = new Set();

  const tryPush = (item) => {
    const id = idSelector(item);
    if (!seenIds.has(id)) {
      seenIds.add(id);
      merged.push(item);
    }
  };

  while (i < arr1.length && j < arr2.length) {
    // Prefer arr1 on sort-key ties so arr1 wins duplicate conflicts
    if (keySelector(arr1[i]) <= keySelector(arr2[j])) {
      tryPush(arr1[i]);
      i++;
    } else {
      tryPush(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    tryPush(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    tryPush(arr2[j]);
    j++;
  }

  return merged;
}

```

* **Time Complexity:** $O(n + m)$ — `Set.prototype.has()` and `Set.prototype.add()` run in $O(1)$ average time.
* **Space Complexity:** $O(n + m)$ for the output array and the `seenIds` set.

---

### Usage Example

In this example, `id: 2` exists in both arrays with different timestamps (`10:00` vs `10:05`). The earlier entry from `feedA` is kept, and the duplicate from `feedB` is skipped.

```javascript
const feedA = [
  { id: 1, timestamp: 1000, status: "init" },
  { id: 2, timestamp: 1005, status: "pending" },
];

const feedB = [
  { id: 2, timestamp: 1010, status: "complete" },
  { id: 3, timestamp: 1015, status: "verified" },
];

const result = mergeAndDedupeObjects(feedA, feedB, (item) => item.timestamp);
// Result:
// [
//   { id: 1, timestamp: 1000, status: "init" },
//   { id: 2, timestamp: 1005, status: "pending" },
//   { id: 3, timestamp: 1015, status: "verified" }
// ]

```

> **Note:** If you instead want the **latest** record to win when an `id` collides (e.g., keeping `{ id: 2, timestamp: 1010, status: "complete" }`), you cannot simply skip later duplicates during a forward pass—you would store items in a `Map` keyed by `id` (overwriting earlier entries) or iterate backward from the end of both arrays.

Show how to merge two sorted arrays of objects in JavaScript so that when two items share an ID, the one with the latest sort key wins while preserving sort order.

To ensure the item with the **latest** sort key wins on ID collisions while maintaining the final ascending sort order, iterate **backward** from the end of both arrays using two pointers.

### Why Backward Iteration Works

Because both arrays are sorted in ascending order, moving from right to left encounters the largest (latest) sort keys first. The first time you see an `id` during a reverse pass, it is guaranteed to be the version with the latest sort key—allowing you to skip all older duplicates in a single $O(n + m)$ pass.

```javascript
function mergeAndKeepLatest(arr1, arr2, keySelector, idSelector = (item) => item.id) {
  let i = arr1.length - 1;
  let j = arr2.length - 1;
  const reversedResult = [];
  const seenIds = new Set();

  const tryPush = (item) => {
    const id = idSelector(item);
    if (!seenIds.has(id)) {
      seenIds.add(id);
      reversedResult.push(item);
    }
  };

  // Traverse from largest sort key to smallest
  while (i >= 0 && j >= 0) {
    // Use >= so arr2 wins on exact sort-key ties (typical "newer batch overrides" behavior)
    if (keySelector(arr2[j]) >= keySelector(arr1[i])) {
      tryPush(arr2[j]);
      j--;
    } else {
      tryPush(arr1[i]);
      i--;
    }
  }

  while (i >= 0) {
    tryPush(arr1[i]);
    i--;
  }

  while (j >= 0) {
    tryPush(arr2[j]);
    j--;
  }

  // Reverse once at the end to restore ascending order
  return reversedResult.reverse();
}

```

* **Time Complexity:** $O(n + m)$ — each element is visited once, `Set` lookups are $O(1)$, and `.reverse()` runs in $O(n + m)$.
* **Space Complexity:** $O(n + m)$ for the result array and `seenIds` set.

---

### Usage Example

In this scenario, `id: 1` and `id: 2` appear in both feeds. When `id: 1` is updated at `timestamp: 1020`, its new position reflects its updated timestamp, while its older entry (`timestamp: 1000`) is discarded.

```javascript
const existingRecords = [
  { id: 1, timestamp: 1000, status: "draft" },
  { id: 2, timestamp: 1005, status: "pending" },
];

const incomingUpdates = [
  { id: 2, timestamp: 1010, status: "active" },
  { id: 1, timestamp: 1020, status: "published" },
];

const merged = mergeAndKeepLatest(
  existingRecords,
  incomingUpdates,
  (item) => item.timestamp
);

// Result (sorted ascending, latest version per ID):
// [
//   { id: 2, timestamp: 1010, status: "active" },
//   { id: 1, timestamp: 1020, status: "published" }
// ]

```

> **Note on sort order:** If an updated record's timestamp increases (like `id: 1` moving from `1000` to `1020`), placing it at `1020` keeps the output strictly sorted by `timestamp`. If you instead want to update the record **in place** at its original sort position rather than moving it to the new timestamp's position, use a `Map` to overwrite values by `id` without changing their original insertion order.

To ensure the item with the **latest** sort key wins on ID collisions while maintaining the final ascending sort order, iterate **backward** from the end of both arrays using two pointers.

### Why Backward Iteration Works

Because both arrays are sorted in ascending order, moving from right to left encounters the largest (latest) sort keys first. The first time you see an `id` during a reverse pass, it is guaranteed to be the version with the latest sort key—allowing you to skip all older duplicates in a single $O(n + m)$ pass.

```javascript
function mergeAndKeepLatest(arr1, arr2, keySelector, idSelector = (item) => item.id) {
  let i = arr1.length - 1;
  let j = arr2.length - 1;
  const reversedResult = [];
  const seenIds = new Set();

  const tryPush = (item) => {
    const id = idSelector(item);
    if (!seenIds.has(id)) {
      seenIds.add(id);
      reversedResult.push(item);
    }
  };

  // Traverse from largest sort key to smallest
  while (i >= 0 && j >= 0) {
    // Use >= so arr2 wins on exact sort-key ties (typical "newer batch overrides" behavior)
    if (keySelector(arr2[j]) >= keySelector(arr1[i])) {
      tryPush(arr2[j]);
      j--;
    } else {
      tryPush(arr1[i]);
      i--;
    }
  }

  while (i >= 0) {
    tryPush(arr1[i]);
    i--;
  }

  while (j >= 0) {
    tryPush(arr2[j]);
    j--;
  }

  // Reverse once at the end to restore ascending order
  return reversedResult.reverse();
}

```

* **Time Complexity:** $O(n + m)$ — each element is visited once, `Set` lookups are $O(1)$, and `.reverse()` runs in $O(n + m)$.
* **Space Complexity:** $O(n + m)$ for the result array and `seenIds` set.

---

### Usage Example

In this scenario, `id: 1` and `id: 2` appear in both feeds. When `id: 1` is updated at `timestamp: 1020`, its new position reflects its updated timestamp, while its older entry (`timestamp: 1000`) is discarded.

```javascript
const existingRecords = [
  { id: 1, timestamp: 1000, status: "draft" },
  { id: 2, timestamp: 1005, status: "pending" },
];

const incomingUpdates = [
  { id: 2, timestamp: 1010, status: "active" },
  { id: 1, timestamp: 1020, status: "published" },
];

const merged = mergeAndKeepLatest(
  existingRecords,
  incomingUpdates,
  (item) => item.timestamp
);

// Result (sorted ascending, latest version per ID):
// [
//   { id: 2, timestamp: 1010, status: "active" },
//   { id: 1, timestamp: 1020, status: "published" }
// ]

```

> **Note on sort order:** If an updated record's timestamp increases (like `id: 1` moving from `1000` to `1020`), placing it at `1020` keeps the output strictly sorted by `timestamp`. If you instead want to update the record **in place** at its original sort position rather than moving it to the new timestamp's position, use a `Map` to overwrite values by `id` without changing their original insertion order.

Show how to merge two arrays of objects in JavaScript so duplicate IDs are overwritten with the latest data while keeping their original order in the array.

To merge two arrays of objects so that duplicate IDs are overwritten with the latest data while keeping their **original insertion order**, use a JavaScript `Map`.

### Why `Map` Works Here

In JavaScript, `Map` preserves the exact insertion order of keys. Calling `map.set(id, newItem)` on an existing key **updates its value in place** without moving the key to the end of the map.

```javascript
function mergeAndUpdateInPlace(arr1, arr2, idSelector = (item) => item.id) {
  const byId = new Map();

  // 1. Seed the Map with the base array (establishes initial order)
  for (const item of arr1) {
    byId.set(idSelector(item), item);
  }

  // 2. Apply updates: existing IDs are overwritten in place; new IDs append to the end
  for (const item of arr2) {
    const id = idSelector(item);
    if (byId.has(id)) {
      // Optional: use { ...byId.get(id), ...item } if you want a shallow merge of properties
      byId.set(id, item);
    } else {
      byId.set(id, item);
    }
  }

  return Array.from(byId.values());
}

```

* **Time Complexity:** $O(n + m)$ — every object is processed once with $O(1)$ average `Map` lookups and insertions.
* **Space Complexity:** $O(n + m)$ for the `Map` and output array.

---

### Usage Example

Here, `id: 1` is updated in `incomingUpdates`, and `id: 3` is newly added. `id: 1` stays at index `0` with its new data, `id: 2` stays at index `1`, and `id: 3` is appended at index `2`.

```javascript
const baseList = [
  { id: 1, title: "Intro", status: "draft" },
  { id: 2, title: "Setup", status: "published" },
];

const incomingUpdates = [
  { id: 1, title: "Intro", status: "published" },
  { id: 3, title: "Conclusion", status: "draft" },
];

const merged = mergeAndUpdateInPlace(baseList, incomingUpdates);

// Result:
// [
//   { id: 1, title: "Intro", status: "published" }, // Updated in original position
//   { id: 2, title: "Setup", status: "published" }, // Unchanged
//   { id: 3, title: "Conclusion", status: "draft" } // Appended
// ]

```

> **Tip (Conditional Overwrite):** If `arr2` is not guaranteed to have newer data than `arr1`, add a timestamp or version check inside the `if (byId.has(id))` block before calling `byId.set(id, item)` so stale records cannot overwrite newer ones.

Modify mergeAndUpdateInPlace in JavaScript so a duplicate ID is only overwritten if the incoming item has a greater timestamp or version number.

To ensure stale records never overwrite newer ones—even if duplicates appear within the same array or out of order across arrays—compare the extracted version or timestamp against the existing entry in the `Map` before calling `.set()`.

### Implementation (Version-Guarded Overwrite)

Passing a `versionSelector` function lets the helper compare numeric timestamps, `Date` objects, or sequential version numbers while keeping original insertion order intact.

```javascript
function mergeWithVersionCheck(
  arr1,
  arr2,
  versionSelector,
  idSelector = (item) => item.id
) {
  const byId = new Map();

  const upsert = (item) => {
    const id = idSelector(item);
    const existing = byId.get(id);

    // Insert if new, or overwrite in place only if incoming version is strictly greater
    if (!existing || versionSelector(item) > versionSelector(existing)) {
      byId.set(id, item);
    }
  };

  for (const item of arr1) {
    upsert(item);
  }

  for (const item of arr2) {
    upsert(item);
  }

  return Array.from(byId.values());
}

```

* **Time Complexity:** $O(n + m)$ — each element is checked once with $O(1)$ average `Map` operations.
* **Space Complexity:** $O(n + m)$ for the `Map` and resulting array.

---

### Usage Example

In this scenario, `id: 1` has a newer version in `incomingBatch` (`v2 > v1`) and updates in place at index `0`. Meanwhile, `id: 2` in `incomingBatch` is stale (`v4 < v5`), so the existing `v5` record is preserved.

```javascript
const currentState = [
  { id: 1, version: 1, title: "Intro" },
  { id: 2, version: 5, title: "API Reference (Final)" },
];

const incomingBatch = [
  { id: 1, version: 2, title: "Intro (Edited)" },     // Newer -> overwrites
  { id: 2, version: 4, title: "API Reference (Draft)" }, // Stale -> ignored
  { id: 3, version: 1, title: "Changelog" },             // New   -> appended
];

const merged = mergeWithVersionCheck(
  currentState,
  incomingBatch,
  (item) => item.version
);

// Result:
// [
//   { id: 1, version: 2, title: "Intro (Edited)" },
//   { id: 2, version: 5, title: "API Reference (Final)" },
//   { id: 3, version: 1, title: "Changelog" }
// ]

```

> **Note on equal versions:** Using `>` keeps the existing entry on version ties (`v2 === v2`). Switch to `>=` if you want incoming records to win when versions match.

# **Merge Sorted Array – JavaScript Interview Problem**

**Problem:** Given two sorted arrays `nums1` and `nums2`, merge `nums2` into `nums1` in sorted order.

* `nums1` has length `m + n`.
* Its first `m` elements contain valid values.
* Its remaining `n` positions are empty slots (`0` placeholders).
* `nums2` has `n` sorted elements.
* Modify `nums1` in-place without creating another array.

## **1. Example**

```javascript
Input:
nums1 = [1, 2, 3, 0, 0, 0]
m = 3

nums2 = [2, 5, 6]
n = 3

Output:
[1, 2, 2, 3, 5, 6]
```

## **2. Optimal solution – Three pointers**

Recommended – O(m + n)

Start from the end of both arrays and fill `nums1` from right to left.

```javascript
function merge(nums1, m, nums2, n) {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }

    k--;
  }

  return nums1;
}

console.log(
  merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3)
);

// [1, 2, 2, 3, 5, 6]
```

## **3. Dry run**

Input:

```javascript
nums1 = [1, 2, 3, 0, 0, 0]
nums2 = [2, 5, 6]

i = 2
j = 2
k = 5
```

| Step | Comparison | Placement    | nums1         |
| ---- | ---------- | ------------ | ------------- |
| 1    | 3 vs 6     | 6 at index 5 | [1,2,3,0,0,6] |
| 2    | 3 vs 5     | 5 at index 4 | [1,2,3,0,5,6] |
| 3    | 3 vs 2     | 3 at index 3 | [1,2,3,3,5,6] |
| 4    | 2 vs 2     | 2 at index 2 | [1,2,2,3,5,6] |

The remaining elements of `nums1` are already in their correct positions.

## **4. Why start from the end?**

If you start from the beginning, you may overwrite values in `nums1` that you haven't processed yet.

Starting from the end avoids this problem because the last `n` positions are available for merged values.

## **5. Complexity analysis**

| Metric                | Complexity |
| --------------------- | ---------- |
| Time                  | O(m + n)   |
| Extra space           | O(1)       |
| Sorting required      | No         |
| In-place modification | Yes        |

## **6. Important edge cases**

```javascript
// Both arrays contain elements
merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3);
// [1, 2, 2, 3, 5, 6]

// nums2 is empty
merge([1], 1, [], 0);
// [1]

// nums1 has no valid elements
merge([0], 0, [1], 1);
// [1]

// nums1 contains larger values
merge([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3);
// [1, 2, 3, 4, 5, 6]

// Duplicate values
merge([1, 2, 2, 0, 0, 0], 3, [2, 2, 3], 3);
// [1, 2, 2, 2, 2, 3]
```

## **7. Senior interview follow-up questions**

1. Why do we use three pointers instead of two?
2. Why is merging from the end safer than merging from the beginning?
3. Can you solve this without using `sort()`?
4. What happens when `nums2` is empty?
5. What is the time and space complexity?
6. How would you merge two sorted arrays if neither array had extra capacity?

**Interview takeaway:** This problem tests the two-pointer technique, in-place array modification, and how to avoid overwriting unprocessed elements.

# **Merge Sorted Array – 6 Senior Interview Questions and Answers**

## **1. Why do we use three pointers instead of two?**

We use three pointers because we need to track three different positions:

```javascript
let i = m - 1;       // Last valid element in nums1
let j = n - 1;       // Last element in nums2
let k = m + n - 1;   // Last available position in nums1
```

Each pointer has a separate responsibility.

* `i`: Reads elements from the first array.
* `j`: Reads elements from the second array.
* `k`: Writes the largest element into the correct position.

Example:

```javascript
nums1 = [1, 2, 3, 0, 0, 0];
nums2 = [2, 5, 6];

i = 2;
j = 2;
k = 5;
```

Compare `nums1[i]` and `nums2[j]`.

* 3 vs 6 → place 6 at index 5.
* 3 vs 5 → place 5 at index 4.
* 3 vs 2 → place 3 at index 3.

**Interview answer:** Three pointers independently track two read positions and one write position, allowing an in-place merge without overwriting unprocessed values.

## **2. Why is merging from the end safer than merging from the beginning?**

Because `nums1` already contains valid elements that we must preserve.

Consider:

```javascript
nums1 = [1, 2, 3, 0, 0, 0];
nums2 = [2, 5, 6];
```

If we start from index 0, placing `2` or `5` can overwrite existing values in `nums1` before we have processed them.

Instead, we start from the last available index.

**Visual explanation**

STARTING ARRAYS

**1**

0

**2**

1

**3**

2

**0**

3

**0**

4

**0**

5

Read valid values

Write available slots

FINAL MERGED ARRAY

**1**

0

**2**

1

**2**

2

**3**

3

**5**

4

**6**

5

**Interview answer:** Starting from the end protects the original valid elements because we always write into an unused position or a position whose original value has already been processed.

## **3. Can you solve this without using sort()?**

Yes. Use the two-pointer comparison technique with a third pointer for writing.

```javascript
function merge(nums1, m, nums2, n) {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k--] = nums1[i--];
    } else {
      nums1[k--] = nums2[j--];
    }
  }
}
```

Why no `sort()`?

Both arrays are already sorted. We only need to compare their largest remaining elements.

Sorting again would perform unnecessary work.

## **4. What happens when nums2 is empty?**

If `n = 0`, the while loop never executes because `j = -1`.

```javascript
function merge(nums1, m, nums2, n) {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k--] = nums1[i--];
    } else {
      nums1[k--] = nums2[j--];
    }
  }

  return nums1;
}

console.log(merge([1, 2, 3], 3, [], 0));
// [1, 2, 3]
```

No additional logic is required.

**Important:** We loop while `j >= 0`, not while `i >= 0`, because the remaining elements in `nums1` are already in their correct positions.

## **5. What is the time and space complexity?**

| Complexity   | Explanation  |
| ------------ | ------------ |
| Time         | O(m + n)     |
| Extra space  | O(1)         |
| Sorting      | Not required |
| Modification | In-place     |

Each element from `nums1` and `nums2` is processed at most once.

The algorithm does not create another array.

## **6. How would you merge two sorted arrays if neither array had extra capacity?**

This is a different problem.

Suppose:

```javascript
nums1 = [1, 4, 7, 8];
nums2 = [2, 3, 9];
```

Neither array has extra capacity.

We can use the **Gap Method**, which is useful when we want to merge without allocating a third array.

### **Gap Method implementation**

```javascript
function mergeWithoutExtraSpace(arr1, arr2) {
  const n = arr1.length;
  const m = arr2.length;

  function nextGap(gap) {
    if (gap <= 1) return 0;
    return Math.ceil(gap / 2);
  }

  for (
    let gap = nextGap(n + m);
    gap > 0;
    gap = nextGap(gap)
  ) {
    let left = 0;
    let right = gap;

    while (right < n + m) {
      let leftValue =
        left < n ? arr1[left] : arr2[left - n];

      let rightValue =
        right < n ? arr1[right] : arr2[right - n];

      if (leftValue > rightValue) {
        if (left < n && right < n) {
          [arr1[left], arr1[right]] =
            [arr1[right], arr1[left]];
        } else if (left < n) {
          [arr1[left], arr2[right - n]] =
            [arr2[right - n], arr1[left]];
        } else {
          [arr2[left - n], arr2[right - n]] =
            [arr2[right - n], arr2[left - n]];
        }
      }

      left++;
      right++;
    }
  }
}

const arr1 = [1, 4, 7, 8];
const arr2 = [2, 3, 9];

mergeWithoutExtraSpace(arr1, arr2);

console.log(arr1); // [1, 2, 3, 4]
console.log(arr2); // [7, 8, 9]
```

**Result:** The two arrays remain separate, but together their values are sorted.

Complexity:

* Time: O((m + n) log(m + n)).
* Auxiliary space: O(1).

## **Final interview revision**

| Question            | Key concept                      |
| ------------------- | -------------------------------- |
| Why three pointers? | Two readers + one writer         |
| Why from the end?   | Avoid overwriting valid elements |
| Without sort()?     | Two-pointer comparison           |
| Empty nums2?        | Loop doesn't execute             |
| Complexity?         | O(m+n) time, O(1) extra space    |
| No extra capacity?  | Gap Method                       |

**Senior-level takeaway:** Understand both variations. The standard Merge Sorted Array problem uses three pointers from the end. When neither array has extra capacity, the Gap Method is one in-place alternative.
