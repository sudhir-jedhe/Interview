# **Point to Next Higher Value Node in a Linked List with an Arbitrary Pointer**

This problem uses two pointers in each node:

- `next`: maintains the original linked-list order.
- `arbit`: must point to the node with the **smallest value greater than the current node's value**.

The original `next` pointers and node data must remain unchanged.

## **1. Problem statement**

Given a singly linked list where every node has an additional `arbit` pointer initially set to `null`, populate the `arbit` pointers so that they form a sorted linked list in ascending order.

Return the node with the minimum value (the head of the sorted `arbit` chain).

**Example**

Input:

```plaintext
5 → 10 → 2 → 3
```

Expected arbitrary-pointer chain:

```plaintext
2 → 3 → 5 → 10
```

The original `next` chain must remain:

```plaintext
5 → 10 → 2 → 3
```

Expected output:

```plaintext
Original next chain: 5 → 10 → 2 → 3
Sorted arbit chain:  2 → 3 → 5 → 10
```

## **2. Explanation of the provided approach**

Your implementation uses **Merge Sort on the&#x20;**`arbit`**&#x20;pointers**, rather than sorting the original `next` chain.

The important trick is this initialization:

```javascript
while (temp !== null) {
  temp.arbit = temp.next;
  temp = temp.next;
}
```

Initially, `arbit` is `null`. This copies the original linked-list connections into the arbitrary pointers.

Now both chains look like:

```plaintext
next:  5 → 10 → 2 → 3
arbit: 5 → 10 → 2 → 3
```

Merge Sort then operates exclusively on `arbit`.

During sorting:

- `getMiddle()` finds the middle node using slow and fast pointers.
- `MergeSort()` splits the arbitrary-pointer chain.
- `SortedMerge()` combines sorted chains in ascending order.
- The original `next` pointers are not changed.

## **3. Improved JavaScript implementation**

Your algorithm is correct for the standard interpretation of the problem. I would improve it by making `SortedMerge()` iterative, avoiding unnecessary recursion during merging.

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.arbit = null;
  }
}

// Find the middle of the arbit chain.
function getMiddle(head) {
  if (!head) return null;

  let slow = head;
  let fast = head.arbit;

  while (fast && fast.arbit) {
    slow = slow.arbit;
    fast = fast.arbit.arbit;
  }

  return slow;
}

// Merge two sorted arbit chains iteratively.
function sortedMerge(a, b) {
  const dummy = { arbit: null };
  let tail = dummy;

  while (a && b) {
    if (a.data <= b.data) {
      tail.arbit = a;
      a = a.arbit;
    } else {
      tail.arbit = b;
      b = b.arbit;
    }

    tail = tail.arbit;
  }

  tail.arbit = a || b;

  return dummy.arbit;
}

// Merge sort using arbit pointers.
function mergeSort(head) {
  if (!head || !head.arbit) {
    return head;
  }

  const middle = getMiddle(head);
  const rightHead = middle.arbit;

  middle.arbit = null;

  const left = mergeSort(head);
  const right = mergeSort(rightHead);

  return sortedMerge(left, right);
}

// Populate arbit pointers and return sorted head.
function populateArbit(head) {
  if (!head) return null;

  // Copy next chain into arbit chain.
  let current = head;

  while (current) {
    current.arbit = current.next;
    current = current.next;
  }

  // Sort only the arbit chain.
  return mergeSort(head);
}

// Print original next chain.
function printNext(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.next;
  }

  console.log("Next:", result.join(" -> "));
}

// Print sorted arbit chain.
function printArbit(head) {
  const result = [];

  while (head) {
    result.push(head.data);
    head = head.arbit;
  }

  console.log("Arbit:", result.join(" -> "));
}

// Example.
const head = new Node(5);
head.next = new Node(10);
head.next.next = new Node(2);
head.next.next.next = new Node(3);

const sortedHead = populateArbit(head);

printNext(head);
printArbit(sortedHead);
```

Output:

```plaintext
Next: 5 -> 10 -> 2 -> 3
Arbit: 2 -> 3 -> 5 -> 10
```

## **4. Dry run**

Input:

```plaintext
5 → 10 → 2 → 3
```

After copying `next` into `arbit`:

```plaintext
5 → 10 → 2 → 3
```

Merge Sort divides the chain:

**First division**

**5 → 10**

**2 → 3**

**Sort individual halves**

**5 → 10**

**2 → 3**

**Final merge**

# **2 → 3 → 5 → 10**

Sorted arbit chain

The `next` chain remains untouched throughout the process.

## **5. Complexity analysis**

Let N be the number of nodes.

| Operation                | Complexity                |
| ------------------------ | ------------------------- |
| Copy `next` into `arbit` | O(N)                      |
| Find middle              | O(N) per merge-sort level |
| Divide                   | O(log N) levels           |
| Merge                    | O(N) per level            |
| Total time               | **O(N log N)**            |
| Auxiliary space          | **O(log N)**              |

Why O(log N) auxiliary space?

- Merge Sort recursively divides the list into halves.
- Its recursion depth is O(log N).
- The iterative merge uses O(1) extra space.

The original implementation's recursive `SortedMerge()` could require O(N) call-stack space in the worst case. The improved implementation avoids that.

## **6. Important edge cases**

| Input            | Expected arbit chain |
| ---------------- | -------------------- |
| `null`           | `null`               |
| `5`              | `5`                  |
| `5 → 2`          | `2 → 5`              |
| `5 → 10 → 2 → 3` | `2 → 3 → 5 → 10`     |
| `-3 → 0 → -1`    | `-3 → -1 → 0`        |
| `4 → 4 → 2`      | `2 → 4 → 4`          |

**Important duplicate-value distinction:**

The provided algorithm creates a sorted chain, where equal values can point to each other.

For example:

```plaintext
2 → 4 → 4 → 7
```

If the requirement is that every `arbit` pointer must point to a _strictly greater_ value, this is a different problem. The first `4` must skip the second `4` and point to `7`.

Also, the sorted chain cannot necessarily visit every node when equal values are skipped. The precise requirement must distinguish between sorted successor and strictly greater successor.

## **7. Alternative approaches**

| Approach              | Time       | Auxiliary space | Trade-off                                |
| --------------------- | ---------- | --------------- | ---------------------------------------- |
| Merge Sort on `arbit` | O(N log N) | O(log N)        | Preserves original `next` chain          |
| Array + sort          | O(N log N) | O(N)            | Simple, but needs extra storage          |
| Insertion sort        | O(N²)      | O(1)            | Useful for small or nearly sorted inputs |

### **Array-based alternative**

This is simpler if modifying the arbitrary pointers during sorting is not a concern:

```javascript
function populateArbitUsingArray(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  nodes.sort((a, b) => a.data - b.data);

  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].arbit = nodes[i + 1];
  }

  nodes[nodes.length - 1].arbit = null;

  return nodes[0];
}
```

This preserves the original `next` pointers and sorts the node references rather than creating new nodes.

## **8. Senior-level interview follow-up questions**

1. How would you solve this without modifying the original `next` pointers?
2. How would you handle duplicate values if the next pointer must reference a strictly greater value?
3. Can you implement Merge Sort without recursion?
4. Can you achieve O(N log N) time and O(1) auxiliary space?
5. How would you handle a linked list containing negative values?
6. How would you preserve the original arbitrary pointers if they were not initially `null`?
7. How would you sort the list in descending order?
8. How would you handle a circular linked list?
9. How would you detect whether the original `next` chain contains a cycle before sorting?
10. How would you compare Merge Sort with Quick Sort for linked lists?

**Key interview takeaway:** The clever part of this problem is recognizing that you can use `arbit` as a temporary sorting link while preserving the original `next` structure.

# **Next Higher Value Node Using Arbitrary Pointers — 10 Follow-up Answers**

We will keep the same node structure:

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.arbit = null;
  }
}
```

The key requirement is that sorting must use `arbit` while preserving the original `next` chain.

## **1. How would you solve this without modifying the original&#x20;**`next`**&#x20;pointers?**

The original Merge Sort solution already does this: it copies the `next` references into `arbit`, then sorts only `arbit`.

However, if we must also preserve the original `arbit` pointers, use an array of node references.

```javascript
function populateArbitWithoutChangingNext(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  nodes.sort((a, b) => a.data - b.data);

  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].arbit = nodes[i + 1];
  }

  nodes[nodes.length - 1].arbit = null;

  return nodes[0];
}
```

**Important distinction:**

- Original `next` pointers are preserved.
- Original `arbit` pointers are overwritten.
- If both pointer types must be preserved, create separate output nodes or return a separate sorted array of references.

**Complexity:** O(N log N) time and O(N) auxiliary space.

## **2. How would you handle duplicate values if the pointer must reference a strictly greater value?**

Suppose the list is:

```plaintext
5 → 2 → 5 → 3 → 7
```

Sorted values:

```plaintext
2 → 3 → 5 → 5 → 7
```

For strictly greater values:

- Both nodes containing `5` must point to the node containing `7`.
- The node containing `7` points to `null`.
- The node containing `3` points to the first node containing `5`.

We can sort the node references and scan backward to find the next strictly greater node.

```javascript
function populateStrictlyGreater(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  nodes.sort((a, b) => a.data - b.data);

  let nextGreater = null;

  for (let i = nodes.length - 1; i >= 0; ) {
    let j = i;

    // Find the beginning of this equal-value group.
    while (j >= 0 && nodes[j].data === nodes[i].data) {
      j--;
    }

    // All nodes in this group point to a strictly
    // greater value, not to another equal value.
    for (let k = j + 1; k <= i; k++) {
      nodes[k].arbit = nextGreater;
    }

    // Update only after processing the entire group.
    nextGreater = nodes[i];

    i = j;
  }

  return nodes[0];
}
```

Example:

```javascript
const head = new Node(5);
head.next = new Node(2);
head.next.next = new Node(5);
head.next.next.next = new Node(3);
head.next.next.next.next = new Node(7);

populateStrictlyGreater(head);
```

Result:

```plaintext
Node value    arbit target

2             3
3             5
5             7
5             7
7             null
```

Important

&#x20;Process equal values as a group before updating `nextGreater`. Otherwise, duplicate nodes might incorrectly point to one another.

**Complexity:** O(N log N) time and O(N) auxiliary space.

## **3. Can you implement Merge Sort without recursion?**

Yes. Use **bottom-up iterative Merge Sort**.

Instead of recursively splitting the list, merge adjacent groups of increasing sizes:

```plaintext
Pass 1: group size = 1

5 | 10 | 2 | 3
↓
5 → 10 | 2 → 3

Pass 2: group size = 2

5 → 10 | 2 → 3
↓
2 → 3 → 5 → 10
```

The following implementation sorts using only `arbit`.

```javascript
function split(head, size) {
  if (!head) return null;

  let current = head;

  for (let i = 1; i < size && current.arbit; i++) {
    current = current.arbit;
  }

  const remaining = current.arbit;
  current.arbit = null;

  return remaining;
}

function mergeRuns(a, b) {
  const dummy = { arbit: null };
  let tail = dummy;

  while (a && b) {
    if (a.data <= b.data) {
      tail.arbit = a;
      a = a.arbit;
    } else {
      tail.arbit = b;
      b = b.arbit;
    }

    tail = tail.arbit;
  }

  tail.arbit = a || b;

  while (tail.arbit) {
    tail = tail.arbit;
  }

  return {
    head: dummy.arbit,
    tail,
  };
}

function iterativeMergeSort(head) {
  if (!head || !head.arbit) return head;

  // Calculate the number of nodes.
  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.arbit;
  }

  // Merge runs of size 1, 2, 4, 8...
  for (let size = 1; size < length; size *= 2) {
    const dummy = { arbit: null };
    let previousTail = dummy;

    current = head;

    while (current) {
      const left = current;
      const right = split(left, size);

      // Save the remaining run before merging.
      current = split(right, size);

      const merged = mergeRuns(left, right);

      previousTail.arbit = merged.head;
      merged.tail.arbit = current;

      previousTail = merged.tail;
    }

    head = dummy.arbit;
  }

  return head;
}

// Initialize arbit pointers from next pointers.
function populateArbitIteratively(head) {
  let current = head;

  while (current) {
    current.arbit = current.next;
    current = current.next;
  }

  return iterativeMergeSort(head);
}
```

**Complexity:**

- Time: O(N log N).
- Auxiliary space: O(1).
- Recursion stack: O(1).

510238174

Divide · 0 comparisons

The values begin in their original order.

Merge step

8 · even7 · uneven

Shuffle and restart

Give feedback

The visualization illustrates the merge-sort splitting and merging process. The code above applies the same principle to linked nodes using `arbit`.

## **4. Can you achieve O(N log N) time and O(1) auxiliary space?**

Yes. The iterative bottom-up implementation in Question 3 achieves this.

The important distinction is:

| Implementation       | Time       | Auxiliary space |
| -------------------- | ---------- | --------------- |
| Recursive Merge Sort | O(N log N) | O(log N)        |
| Iterative Merge Sort | O(N log N) | O(1)            |
| Array + sort         | O(N log N) | O(N)            |

The iterative algorithm uses a fixed number of pointers:

- `head`
- `current`
- `left`
- `right`
- `previousTail`
- `dummy`
- `merged`

It does not allocate an array or use recursion.

**Interview clarification:** O(1) auxiliary space excludes the original nodes, because the algorithm reuses them. It does modify the `arbit` chain. The original `next` chain remains unchanged.

## **5. How would you handle a linked list containing negative values?**

No special handling is needed. Merge Sort works with negative, positive, and zero values.

Example:

```plaintext
Input:
-5 → 10 → -2 → 0 → -10

Sorted arbit:
-10 → -5 → -2 → 0 → 10
```

Use a comparison rather than assuming values are positive:

```javascript
if (a.data <= b.data) {
  // Take a
} else {
  // Take b
}
```

For a general-purpose comparator that also supports `BigInt`, use:

```javascript
function compare(a, b) {
  if (a.data < b.data) return -1;
  if (a.data > b.data) return 1;
  return 0;
}
```

Avoid:

```javascript
a.data - b.data;
```

That subtraction is unsuitable for `BigInt` and can be problematic when numeric values exceed safe integer precision.

**Complexity:** O(N log N) time.

## **6. How would you preserve the original arbitrary pointers if they were not initially null?**

There is an important requirement conflict here.

If the output must use the same `arbit` field to store the new sorted relationships, it is impossible to preserve the original arbitrary pointers in that same field simultaneously.

There are three approaches:

**Approach A: Store the original arbitrary pointers in a Map.**

```javascript
function saveOriginalArbit(head) {
  const original = new Map();

  let current = head;

  while (current) {
    original.set(current, current.arbit);
    current = current.next;
  }

  return original;
}
```

This allows you to restore the original pointers later:

```javascript
function restoreArbit(head, original) {
  let current = head;

  while (current) {
    current.arbit = original.get(current);
    current = current.next;
  }
}
```

However, restoring them means the sorted `arbit` chain is no longer available.

**Approach B: Use another pointer field.**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.arbit = null;
    this.nextHigher = null;
  }
}
```

Now:

- `next` preserves original order.
- `arbit` preserves its original relationship.
- `nextHigher` stores the sorted successor.

**Approach C: Return a separate sorted result.**

Use an array of node references or a separate mapping without changing any original pointers.

**Best interview answer:** Ask whether the requirement is to restore the original arbitrary pointers or replace them with the new sorted relationships. Both cannot occupy the same pointer field at the same time.

## **7. How would you sort the list in descending order?**

Change the merge comparison from ascending to descending.

Ascending:

```javascript
if (a.data <= b.data) {
  // Take a
}
```

Descending:

```javascript
if (a.data >= b.data) {
  // Take a
}
```

Here is the descending merge function:

```javascript
function sortedMergeDescending(a, b) {
  const dummy = { arbit: null };
  let tail = dummy;

  while (a && b) {
    if (a.data >= b.data) {
      tail.arbit = a;
      a = a.arbit;
    } else {
      tail.arbit = b;
      b = b.arbit;
    }

    tail = tail.arbit;
  }

  tail.arbit = a || b;

  return dummy.arbit;
}
```

Example:

```plaintext
Original:
5 → 10 → 2 → 3

Descending arbit:
10 → 5 → 3 → 2
```

**Complexity:** O(N log N) time. The recursive or iterative Merge Sort implementation determines auxiliary space.

## **8. How would you handle a circular linked list?**

A normal Merge Sort expects a linear chain ending in `null`.

For a circular list:

```plaintext
      ┌───────────────┐
      ↓               │
      5 → 10 → 2 → 3 ─┘
```

We must avoid traversing forever.

For a simple circular list where the last node points back to the head:

1. Count the nodes by traversing until we reach the head again.
2. Copy the `next` relationships into `arbit`.
3. Set the last node's `arbit` to `null`.
4. Apply the normal iterative Merge Sort.

```javascript
function populateCircularArbit(head) {
  if (!head) return null;

  let current = head;
  let length = 0;

  // Count each node exactly once.
  do {
    length++;
    current = current.next;
  } while (current !== head);

  // Build a linear arbit chain.
  current = head;

  for (let i = 0; i < length; i++) {
    const next = current.next;

    current.arbit = i === length - 1 ? null : next;

    current = next;
  }

  // Sort only the arbit chain.
  return iterativeMergeSort(head);
}
```

Example:

```plaintext
Original circular next:
5 → 10 → 2 → 3
↑             ↓
└─────────────┘

Sorted arbit:
2 → 3 → 5 → 10 → null
```

The original circular `next` chain remains unchanged.

**Complexity:**

- Time: O(N log N).
- Auxiliary space: O(1) using iterative Merge Sort.

**Important:** This code assumes a simple circular list whose last node points directly to the head. A more general structure can have a non-circular prefix followed by a cycle. That requires identifying the cycle entry and counting each reachable node exactly once.

## **9. How would you detect whether the original&#x20;**`next`**&#x20;chain contains a cycle before sorting?**

Use Floyd's Cycle Detection Algorithm.

```javascript
function detectCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}
```

To find the cycle entry:

```javascript
function findCycleEntry(head) {
  let slow = head;
  let fast = head;

  // Detect meeting point.
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      break;
    }
  }

  if (!fast || !fast.next) {
    return null;
  }

  // Find cycle entry.
  slow = head;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

**Complexity:**

| Operation        | Complexity |
| ---------------- | ---------- |
| Cycle detection  | O(N)       |
| Find cycle entry | O(N)       |
| Auxiliary space  | O(1)       |

A useful combined implementation for linear lists:

```javascript
function populateArbitSafely(head) {
  if (!head) return null;

  if (detectCycle(head)) {
    throw new Error(
      "Cannot sort a cyclic next chain using the linear-list algorithm.",
    );
  }

  let current = head;

  while (current) {
    current.arbit = current.next;
    current = current.next;
  }

  return iterativeMergeSort(head);
}
```

For the general cycle case, we can still sort all distinct nodes reachable from `head` without changing `next`:

```javascript
function countReachableNodes(head) {
  let slow = head;
  let fast = head;

  // Find cycle meeting point.
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) break;
  }

  // No cycle.
  if (!fast || !fast.next) {
    let count = 0;

    for (let current = head; current; current = current.next) {
      count++;
    }

    return count;
  }

  // Find cycle entry and prefix length.
  slow = head;
  let prefixLength = 0;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
    prefixLength++;
  }

  const entry = slow;

  // Count cycle length.
  let cycleLength = 1;
  let current = entry.next;

  while (current !== entry) {
    cycleLength++;
    current = current.next;
  }

  return prefixLength + cycleLength;
}

function populateArbitForAnyNextChain(head) {
  if (!head) return null;

  const length = countReachableNodes(head);
  let current = head;

  // Create a linear arbit chain containing every
  // distinct node reachable through next.
  for (let i = 0; i < length; i++) {
    const next = current.next;

    current.arbit = i === length - 1 ? null : next;

    current = next;
  }

  return iterativeMergeSort(head);
}
```

This version handles both ordinary linked lists and chains that eventually enter a cycle.

**Complexity:** O(N log N) total time and O(1) auxiliary space. The cycle detection and initialization take O(N); sorting takes O(N log N).

## **10. How would you compare Merge Sort with Quick Sort for linked lists?**

| Comparison                 | Merge Sort                         | Quick Sort            |
| -------------------------- | ---------------------------------- | --------------------- |
| Average time               | O(N log N)                         | O(N log N)            |
| Worst-case time            | O(N log N)                         | O(N²)                 |
| Stability                  | Stable when ties choose left first | Usually unstable      |
| Recursive space            | O(log N)                           | O(log N) average      |
| Worst-case recursive space | O(log N)                           | O(N)                  |
| Linked-list suitability    | Excellent                          | Less suitable         |
| Splitting                  | Easy using slow/fast pointers      | Requires partitioning |
| Merging                    | Natural for linked lists           | More complicated      |

### **Why Merge Sort is usually better for linked lists**

Merge Sort does not need random access.

It only needs to:

- Traverse pointers.
- Split a chain.
- Compare node values.
- Rearrange links.

Quick Sort is more naturally suited to arrays because partitioning commonly relies on efficient indexed access.

### **Quick Sort example**

A linked-list Quick Sort can partition nodes around a pivot:

```plaintext
Input:
5 → 10 → 2 → 3

Pivot = 5

Smaller:
2 → 3

Equal:
5

Greater:
10

Result:
2 → 3 → 5 → 10
```

However, repeatedly selecting a poor pivot can result in O(N²) time.

### **Interview conclusion**

For this problem, I would choose **bottom-up Merge Sort on the&#x20;**`arbit`**&#x20;pointers** because it offers:

- Guaranteed O(N log N) time.
- O(1) auxiliary space.
- No recursion.
- Stable sorting.
- No modification to the original `next` pointers.

## **Final revision: All 10 follow-ups**

| #   | Question                         | Main concept                        |
| --- | -------------------------------- | ----------------------------------- |
| 1   | Preserve original `next`         | Sort node references                |
| 2   | Strictly greater with duplicates | Process equal-value groups          |
| 3   | Iterative Merge Sort             | Bottom-up merging                   |
| 4   | O(N log N), O(1) space           | Iterative Merge Sort                |
| 5   | Negative values                  | General comparison                  |
| 6   | Preserve original `arbit`        | Separate storage or field           |
| 7   | Descending sort                  | Reverse merge comparison            |
| 8   | Circular linked list             | Count and linearize `arbit` chain   |
| 9   | Detect cycle                     | Floyd's algorithm                   |
| 10  | Merge Sort vs Quick Sort         | Stability and worst-case guarantees |

**Most important senior-level distinction:** O(1) auxiliary space is achievable only because we are allowed to reuse the `arbit` pointers as sorting workspace. If all existing pointers must remain unchanged, additional storage or a separate output structure is necessary.
