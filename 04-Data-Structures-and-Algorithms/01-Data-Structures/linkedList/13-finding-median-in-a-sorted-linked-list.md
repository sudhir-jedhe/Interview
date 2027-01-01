# **Finding Median in a Sorted Linked List**

## **1. Problem Statement**

Given the head of a **sorted singly linked list**, find its median without modifying the list.

- If the number of nodes is odd, return the middle node's value.
- If the number of nodes is even, return the average of the two middle node values.
- An empty list should be handled explicitly.

## **2. Examples**

**Example 1 – Odd number of nodes**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

Output:

```plaintext
3
```

Explanation: There are 5 nodes. The middle node is at zero-based index 2.

**Example 2 – Even number of nodes**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → null
```

Output:

```plaintext
3.5
```

Explanation: The two middle values are 3 and 4.

\\[ Median = \frac{3+4}{2}=3.5 \\]

## **3. Review of your two implementations**

### **Implementation 1: Slow and fast pointers**

Correct algorithm

Your first implementation uses the classic slow/fast pointer technique.

```javascript
let slow = head;
let fast = head;
let prevSlow = head;

while (fast && fast.next) {
  fast = fast.next.next;
  prevSlow = slow;
  slow = slow.next;
}
```

The pointer positions after the loop determine whether the list has an odd or even number of nodes.

| List length | `slow` | `prevSlow` | Median      |
| ----------- | ------ | ---------- | ----------- |
| 5           | 3      | 2          | 3           |
| 6           | 4      | 3          | (3 + 4) / 2 |

**Why it works**

- `slow` moves one node per iteration.
- `fast` moves two nodes per iteration.
- When `fast` reaches the end, `slow` is at the middle or upper-middle node.
- `prevSlow` remembers the lower-middle node.

**Issues to fix:**

1. `document.write()` is browser-specific and should not be inside an algorithm function.
2. The function name `printMidean` has a spelling mistake.
3. It returns nothing. Prefer returning the median.
4. `head === null` should return a defined result or throw an error.
5. Use strict comparisons and `let`/`const`.

### **Implementation 2: Count nodes and find Kth elements**

Correct result, unnecessary traversal

Your second implementation first counts all nodes and then calls `findKth()` one or two times.

For an even-length list, it traverses the list three times:

1. Count all nodes.
2. Find the upper-middle node.
3. Find the lower-middle node.

It is correct for valid, non-empty lists, but the two middle values can be obtained in one traversal using slow/fast pointers.

## **4. Recommended optimized solution – Slow and fast pointers**

We can solve this in a single traversal without counting nodes or using an auxiliary array.

```javascript
class ListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

function findMedian(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;
  let prevSlow = null;

  while (fast && fast.next) {
    prevSlow = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Odd number of nodes.
  if (fast !== null) {
    return slow.val;
  }

  // Even number of nodes.
  return (prevSlow.val + slow.val) / 2;
}
```

### **5. Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → null
```

Initial state:

```plaintext
slow = 1
fast = 1
prevSlow = null
```

Pointer movement:

| Iteration | slow | fast | prevSlow |
| --------- | ---- | ---- | -------- |
| Initial   | 1    | 1    | null     |
| 1         | 2    | 3    | 1        |
| 2         | 3    | 5    | 2        |
| 3         | 4    | null | 3        |

Loop terminates because `fast` is null.

Therefore:

```javascript
return (3 + 4) / 2;
// 3.5
```

For an odd-length list:

```plaintext
1 → 2 → 3 → 4 → 5 → null
```

At termination:

```plaintext
slow = 3
fast = 5
prevSlow = 2
```

Since `fast !== null`, the list has an odd number of nodes.

```javascript
return slow.val;
// 3
```

### **6. Complexity analysis**

| Metric            | Complexity | Reason                               |
| ----------------- | ---------- | ------------------------------------ |
| Time              | O(N)       | Fast pointer traverses the list once |
| Auxiliary space   | O(1)       | Only three pointers                  |
| List modification | None       | Only reads node values               |

This is optimal for a singly linked list because finding the middle requires traversing the nodes.

## **7. Alternative: Count nodes first**

Your second implementation can be simplified to avoid traversing twice to find the middle values.

```javascript
function findMedianByCounting(head) {
  if (!head) return null;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  const middle = Math.floor(length / 2);

  current = head;

  for (let i = 0; i < middle; i++) {
    current = current.next;
  }

  if (length % 2 === 1) {
    return current.val;
  }

  return (current.val + getPreviousValue(head, middle)) / 2;
}

function getPreviousValue(head, index) {
  let current = head;

  for (let i = 1; i < index; i++) {
    current = current.next;
  }

  return current.val;
}
```

This is correct, but the slow/fast approach is simpler and avoids the extra traversal.

## **8. Edge cases to consider**

| Input             | Expected result |
| ----------------- | --------------- |
| `null`            | `null`          |
| `5`               | 5               |
| `1 → 2`           | 1.5             |
| `1 → 2 → 3`       | 2               |
| `1 → 2 → 3 → 4`   | 2.5             |
| `5 → 5 → 5 → 5`   | 5               |
| `-5 → -2 → 0 → 4` | -1              |

Additional interview considerations:

- **Duplicate values:** No special handling is needed.
- **Negative values:** The same algorithm works.
- **Original list:** Remains unchanged.
- **Unsorted list:** The algorithm still finds the middle positions, but it does not calculate the statistical median unless the values are sorted.
- **Very large values:** JavaScript `Number` precision limitations may affect the average.

## **9. Interview follow-up questions**

Try these next:

1. Find the median without using a fast pointer.
2. Find the median in a doubly linked list.
3. Find the median in a circular linked list.
4. Find the median when the list length is unknown.
5. Find the median of two sorted linked lists.
6. Find the median of a linked list without modifying it.
7. Find the Kth smallest element in a sorted linked list.
8. Find the median when nodes are inserted dynamically.
9. Find the median of an unsorted linked list.
10. Find the median of a very large linked list with limited memory.

**Senior interview takeaway:** The slow/fast pointer approach is the best solution for this problem: one traversal, constant auxiliary space, no list modification.

# **Finding Median in a Linked List – 10 Interview Variations**

We'll use JavaScript and cover the algorithm, implementation, dry run, and complexity for each variation.

First, remember the median rule:

- Odd length: middle element.
- Even length: average of the two middle elements.

For a list of length \\(N\\), using zero-based indexing:

\\[ \text{Odd median}=A[\lfloor N/2\rfloor] \\]

\\[ \text{Even median}= \frac{A[N/2-1]+A[N/2]}{2} \\]

We'll assume a sorted list unless a question explicitly says otherwise.

## **Common node classes**

```javascript
class ListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class DoublyNode {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}
```

## **1. Find the median without using a fast pointer**

**Problem:** Find the median using only a single traversal to count nodes, followed by another traversal to reach the middle.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → null
```

**Output**

```plaintext
3.5
```

**Implementation**

```javascript
function findMedianWithoutFast(head) {
  if (!head) return null;

  // First traversal: count nodes.
  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  // Second traversal: reach middle.
  const middle = Math.floor(length / 2);

  current = head;

  for (let i = 0; i < middle; i++) {
    current = current.next;
  }

  if (length % 2 === 1) {
    return current.val;
  }

  // current is upper-middle.
  let previous = head;

  for (let i = 1; i < middle; i++) {
    previous = previous.next;
  }

  return (previous.val + current.val) / 2;
}
```

**Dry run**

```plaintext
List: 1 → 2 → 3 → 4 → 5 → 6

Length = 6
Middle index = 3

Lower middle = 3
Upper middle = 4

Median = (3 + 4) / 2 = 3.5
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)
- Traversals: Two (the even case includes a short additional traversal in this implementation).

A slightly more efficient version can remember the node before the middle during the second traversal:

```javascript
function findMedianWithoutFast(head) {
  if (!head) return null;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  const middle = Math.floor(length / 2);

  let previous = null;
  current = head;

  for (let i = 0; i < middle; i++) {
    previous = current;
    current = current.next;
  }

  return length % 2 ? current.val : (previous.val + current.val) / 2;
}
```

This is the preferred implementation for this variation.

## **2. Find the median in a doubly linked list**

**Problem:** Find the median when each node has both `next` and `prev` pointers.

**Input**

```plaintext
null ← 10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50 → null
```

**Output**

```plaintext
30
```

### **Approach 1: Count and traverse**

```javascript
function findMedianDoubly(head) {
  if (!head) return null;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  const middle = Math.floor(length / 2);

  current = head;

  for (let i = 0; i < middle; i++) {
    current = current.next;
  }

  if (length % 2 === 1) {
    return current.val;
  }

  return (current.prev.val + current.val) / 2;
}
```

### **Approach 2: Use both head and tail**

If the tail is already available, we can move inward from both ends.

```javascript
function findMedianDoublyWithTail(head, tail, length) {
  if (!head || !tail || length === 0) return null;

  let left = head;
  let right = tail;

  const steps = Math.floor(length / 2);

  for (let i = 0; i < steps; i++) {
    left = left.next;
    right = right.prev;
  }

  if (length % 2 === 1) {
    return left.val;
  }

  return (right.val + left.val) / 2;
}
```

**Dry run**

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50

Move inward:
10 and 50
20 and 40
30 and 30

Median = 30
```

**Complexity**

| Approach           | Time | Auxiliary space |
| ------------------ | ---- | --------------- |
| Count and traverse | O(N) | O(1)            |
| Head and tail      | O(N) | O(1)            |

The second approach needs the length and tail to be maintained or supplied.

## **3. Find the median in a circular linked list**

**Problem:** Find the median in a circular singly linked list.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
↑               ↓
└───────────────┘
```

**Output**

```plaintext
3
```

The important difference is that the last node points back to the head, so we cannot use `while (current !== null)`.

### **Implementation**

```javascript
function findMedianCircular(head) {
  if (!head) return null;

  // Count nodes until we reach head again.
  let length = 1;
  let current = head.next;

  while (current !== head) {
    if (!current) {
      throw new Error("Invalid circular linked list");
    }

    length++;
    current = current.next;
  }

  // Find middle.
  const middle = Math.floor(length / 2);

  current = head;

  for (let i = 0; i < middle; i++) {
    current = current.next;
  }

  if (length % 2 === 1) {
    return current.val;
  }

  return (current.val + current.next.val) / 2;
}
```

**Dry run**

```plaintext
1 → 2 → 3 → 4 → 5 → 1

Length = 5
Middle index = 2
Middle value = 3
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)
- Original circular structure: unchanged.

**Important:** This assumes the list is a valid circular list whose cycle starts at `head`. If the list might contain a cycle that starts somewhere else, use Floyd's cycle detection first and define how the circular sequence should be interpreted.

## **4. Find the median when the list length is unknown**

**Problem:** The list length is not provided. Find the median without knowing N beforehand.

This is exactly where slow and fast pointers are useful.

**Implementation**

```javascript
function findMedianUnknownLength(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;
  let previous = null;

  while (fast && fast.next) {
    previous = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  if (fast) {
    return slow.val;
  }

  return (previous.val + slow.val) / 2;
}
```

**Dry run**

```plaintext
Input:
1 → 2 → 3 → 4 → 5 → 6

Initially:
slow = 1
fast = 1

After iteration 1:
slow = 2
fast = 3

After iteration 2:
slow = 3
fast = 5

After iteration 3:
slow = 4
fast = null

Median = (3 + 4) / 2
       = 3.5
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1).

**Interview point:** The list length is unknown initially, but the algorithm determines whether it is odd or even from the final position of `fast`.

## **5. Find the median of two sorted linked lists**

**Problem:** Given two sorted linked lists, find the median of their combined elements without creating another linked list.

**Input**

```plaintext
List 1:
1 → 3 → 5

List 2:
2 → 4 → 6
```

**Output**

```plaintext
3.5
```

Combined sorted sequence:

```plaintext
1 → 2 → 3 → 4 → 5 → 6
```

### **Approach: Merge traversal without creating nodes**

We simulate the merge process, keeping track of only the previous and current values.

```javascript
function findMedianTwoSortedLists(head1, head2) {
  // Count total nodes.
  let length1 = 0;
  let length2 = 0;

  for (let p = head1; p; p = p.next) length1++;
  for (let p = head2; p; p = p.next) length2++;

  const total = length1 + length2;

  if (total === 0) return null;

  const middle = Math.floor(total / 2);

  let p1 = head1;
  let p2 = head2;

  let previous = null;
  let current = null;

  for (let i = 0; i <= middle; i++) {
    previous = current;

    if (p1 && (!p2 || p1.val <= p2.val)) {
      current = p1.val;
      p1 = p1.next;
    } else {
      current = p2.val;
      p2 = p2.next;
    }
  }

  if (total % 2 === 1) {
    return current;
  }

  return (previous + current) / 2;
}
```

**Dry run**

```plaintext
List 1: 1 → 3 → 5
List 2: 2 → 4 → 6

Merged values selected:

1, 2, 3, 4

Previous = 3
Current = 4

Median = (3 + 4) / 2 = 3.5
```

**Complexity**

Let M and N be the lengths of the two lists.

- Time: O(M + N)
- Auxiliary space: O(1)
- No new linked-list nodes created.
- Neither input list is modified.

**Optimization:** If both lengths are already known, you don't need the two counting traversals. The merge only needs to advance through the middle positions.

## **6. Find the median without modifying the original linked list**

**Problem:** Return the median without changing any node or pointer in the original list.

**Implementation**

```javascript
function findMedianPreservingList(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;
  let previous = null;

  while (fast && fast.next) {
    previous = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  if (fast) {
    return slow.val;
  }

  return (previous.val + slow.val) / 2;
}
```

**Why does this preserve the list?**

The algorithm only reads:

```javascript
slow.val;
fast.next;
previous.val;
```

It never performs assignments such as:

```javascript
current.next = ...
```

Therefore:

- No node is removed.
- No node is inserted.
- No pointer is changed.
- The original ordering is preserved.

**Complexity**

- Time: O(N)
- Auxiliary space: O(1).

**Interview insight:** This is the same optimal algorithm as the original problem. Preserving the list does not require copying it.

## **7. Find the Kth smallest element in a sorted linked list**

**Problem:** Given a sorted linked list and K, return the Kth smallest value using 1-based indexing.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50
K = 3
```

**Output**

```plaintext
30
```

### **Implementation**

```javascript
function findKthSmallest(head, k) {
  if (!Number.isInteger(k) || k < 1) {
    throw new RangeError("K must be a positive integer");
  }

  let current = head;
  let position = 1;

  while (current && position < k) {
    current = current.next;
    position++;
  }

  if (!current) {
    throw new RangeError("K exceeds list length");
  }

  return current.val;
}
```

**Dry run**

```plaintext
List:
10 → 20 → 30 → 40 → 50

K = 3

Position 1: 10
Position 2: 20
Position 3: 30

Answer = 30
```

**Complexity**

- Time: O(K)
- Auxiliary space: O(1).

**Follow-up:** If the list is unsorted, you cannot simply return the Kth node. You need a selection or sorting algorithm.

## **8. Find the median when nodes are inserted dynamically**

**Problem:** Nodes are inserted into a sorted linked list over time. We want to retrieve the median efficiently after every insertion.

A useful optimization is to maintain:

- `head`: first node.
- `tail`: last node.
- `size`: number of nodes.
- `lower`: lower-middle node.
- `upper`: upper-middle node.

For odd lengths, both middle pointers refer to the same node.

### **Implementation**

```javascript
class DynamicMedianList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.lower = null;
    this.upper = null;
    this.size = 0;
  }

  insert(value) {
    const node = new ListNode(value);

    // Insert into sorted position.
    if (!this.head) {
      this.head = node;
      this.tail = node;
      this.lower = node;
      this.upper = node;
      this.size = 1;
      return;
    }

    if (value < this.head.val) {
      node.next = this.head;
      this.head = node;
    } else if (value >= this.tail.val) {
      this.tail.next = node;
      this.tail = node;
    } else {
      let current = this.head;

      while (current.next && current.next.val <= value) {
        current = current.next;
      }

      node.next = current.next;
      current.next = node;
    }

    this.size++;

    // Update middle pointers.
    if (this.size % 2 === 0) {
      if (value < this.lower.val) {
        this.upper = this.lower;
      } else {
        this.upper = this.lower.next;
      }
    } else {
      if (value < this.lower.val) {
        this.lower = this.lower.next;
      } else {
        this.lower = this.upper;
      }

      this.upper = this.lower;
    }
  }

  getMedian() {
    if (this.size === 0) return null;

    return (this.lower.val + this.upper.val) / 2;
  }
}
```

### **Example**

```javascript
const list = new DynamicMedianList();

list.insert(10);
console.log(list.getMedian()); // 10

list.insert(20);
console.log(list.getMedian()); // 15

list.insert(30);
console.log(list.getMedian()); // 20

list.insert(40);
console.log(list.getMedian()); // 25

list.insert(50);
console.log(list.getMedian()); // 30
```

**Important:** The middle-pointer update assumes insertion is performed in sorted order, as implemented above. Inserting an element takes O(N) time in a singly linked list because finding its insertion position requires traversal.

**Complexity**

| Operation                     | Complexity |
| ----------------------------- | ---------- |
| Insert                        | O(N)       |
| Get median                    | O(1)       |
| Extra space per inserted node | O(1)       |

For a high-volume dynamic median system, two heaps are generally a better choice. They support O(log N) insertion and O(1) median retrieval, although they use O(N) total storage.

### **Correction to variation 8: Dynamic median pointer updates**

There is an important subtlety in maintaining middle pointers: when inserting before the current middle, the middle nodes can shift.

Here is a corrected implementation that tracks the insertion position and updates the pointers based on the old list size.

```javascript
class DynamicMedianList {
  constructor() {
    this.head = null;
    this.lower = null;
    this.upper = null;
    this.size = 0;
  }

  insert(value) {
    const node = new ListNode(value);

    const oldSize = this.size;
    const oldLower = this.lower;
    const oldUpper = this.upper;

    let previous = null;
    let current = this.head;
    let index = 0;

    // Insert after existing equal values.
    while (current && current.val <= value) {
      previous = current;
      current = current.next;
      index++;
    }

    node.next = current;

    if (previous) {
      previous.next = node;
    } else {
      this.head = node;
    }

    this.size++;

    if (oldSize === 0) {
      this.lower = node;
      this.upper = node;
      return;
    }

    if (oldSize % 2 === 0) {
      const middle = oldSize / 2;

      if (index < middle) {
        this.lower = oldLower;
        this.upper = oldLower;
      } else if (index === middle) {
        this.lower = node;
        this.upper = node;
      } else {
        this.lower = oldUpper;
        this.upper = oldUpper;
      }
    } else {
      const middle = Math.floor(oldSize / 2);

      if (index <= middle) {
        this.lower = index === middle ? node : oldLower.prev;

        this.upper = oldLower;
      } else {
        this.lower = oldLower;
        this.upper = oldLower.next;
      }
    }
  }

  getMedian() {
    if (this.size === 0) return null;

    return (this.lower.val + this.upper.val) / 2;
  }
}
```

One detail: because this is a singly linked list, `oldLower.prev` is unavailable. To make the implementation fully correct, we should maintain a predecessor reference or use a doubly linked list for this particular middle-pointer strategy. The implementation above illustrates the update rules, but is not directly runnable for the `index < middle` odd-size case with `ListNode`.

A practical alternative is to maintain a sorted linked list and calculate the median on demand using the slow/fast pointer method. That gives O(N) insertion and O(N) median retrieval, with O(1) extra space. For frequent median queries, two heaps are a better data structure.

Use this simpler, fully correct linked-list implementation if you specifically need a dynamic sorted linked list:

```javascript
class DynamicSortedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  insert(value) {
    const node = new ListNode(value);

    if (!this.head || value < this.head.val) {
      node.next = this.head;
      this.head = node;
    } else {
      let current = this.head;

      while (current.next && current.next.val <= value) {
        current = current.next;
      }

      node.next = current.next;
      current.next = node;
    }

    this.size++;
  }

  getMedian() {
    return findMedianUnknownLength(this.head);
  }
}
```

Example:

```javascript
const list = new DynamicSortedList();

list.insert(10);
list.insert(20);
console.log(list.getMedian()); // 15

list.insert(30);
console.log(list.getMedian()); // 20

list.insert(40);
console.log(list.getMedian()); // 25
```

- Insert: O(N)
- Median retrieval: O(N)
- Auxiliary space per insertion: O(1)

## **9. Find the median of an unsorted linked list**

**Problem:** Find the statistical median when the linked list is not sorted.

**Input**

```plaintext
8 → 2 → 6 → 4 → 10
```

**Output**

```plaintext
6
```

Explanation:

Sorted values:

```plaintext
2 → 4 → 6 → 8 → 10
```

Median = 6.

### **Approach 1: Copy values into an array and sort**

```javascript
function findMedianUnsorted(head) {
  if (!head) return null;

  const values = [];

  let current = head;

  while (current) {
    values.push(current.val);
    current = current.next;
  }

  values.sort((a, b) => a - b);

  const middle = Math.floor(values.length / 2);

  if (values.length % 2 === 1) {
    return values[middle];
  }

  return (values[middle - 1] + values[middle]) / 2;
}
```

**Dry run**

```plaintext
Original:
8 → 2 → 6 → 4 → 10

Array:
[8, 2, 6, 4, 10]

Sorted:
[2, 4, 6, 8, 10]

Middle:
6

Median:
6
```

**Complexity**

- Time: O(N log N)
- Auxiliary space: O(N), including the copied values.

### **Approach 2: Quickselect**

Quickselect finds the element at the required rank without completely sorting the array.

```javascript
function quickSelect(arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[right];

    let position = left;

    for (let i = left; i < right; i++) {
      if (arr[i] < pivot) {
        [arr[i], arr[position]] = [arr[position], arr[i]];

        position++;
      }
    }

    [arr[position], arr[right]] = [arr[right], arr[position]];

    if (position === k) {
      return arr[position];
    }

    if (position < k) {
      left = position + 1;
    } else {
      right = position - 1;
    }
  }

  return undefined;
}

function findMedianQuickSelect(head) {
  const values = [];

  for (let current = head; current; current = current.next) {
    values.push(current.val);
  }

  if (values.length === 0) return null;

  const middle = Math.floor(values.length / 2);

  const upper = quickSelect(values, middle);

  if (values.length % 2 === 1) {
    return upper;
  }

  const lower = quickSelect(values, middle - 1);

  return (lower + upper) / 2;
}
```

**Complexity**

- Average time: O(N)
- Worst-case time: O(N²)
- Auxiliary space: O(N) for the array.

Quickselect is useful when you need a median but don't need the entire collection sorted.

## **10. Find the median of a very large linked list with limited memory**

**Problem:** The linked list contains millions of nodes, and additional memory is limited.

The best approach depends on whether the list is sorted.

### **Case A: List is already sorted**

Use slow and fast pointers.

```javascript
function findMedianLargeSortedList(head) {
  if (!head) return null;

  let slow = head;
  let fast = head;
  let previous = null;

  while (fast && fast.next) {
    previous = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  return fast ? slow.val : (previous.val + slow.val) / 2;
}
```

Best for sorted linked lists

- Time: O(N)
- Auxiliary space: O(1)
- No array required.
- No list modification.

### **Case B: List is unsorted and values are arbitrary**

There is an important memory limitation here.

For an exact median in a general unsorted stream, you cannot guarantee a one-pass algorithm using sublinear memory for arbitrary values.

You have several choices:

| Approach                    | Time                    | Extra memory   | Exact? |
| --------------------------- | ----------------------- | -------------- | ------ |
| Copy and sort               | O(N log N)              | O(N)           | Yes    |
| Quickselect                 | Average O(N)            | O(N)           | Yes    |
| Two heaps                   | O(N log N)              | O(N)           | Yes    |
| Repeated scans              | Potentially O(N²)       | O(1)           | Yes    |
| Approximate quantile sketch | Usually O(N) processing | Small, bounded | No     |

### **Option 1: Two heaps for a dynamic stream**

Maintain:

- Max heap for the lower half.
- Min heap for the upper half.

## **Max heap**

Lower half of values

**20**

**10** **15**

## **Min heap**

Upper half of values

**30**

**40** **50**

Rules:

1. Max heap contains the smaller half.
2. Min heap contains the larger half.
3. Their sizes differ by at most one.
4. The maximum of the lower half and minimum of the upper half determine the median.

For an odd number of elements, return the root of the larger heap. For an even number, average both roots.

Complexity:

- Insert: O(log N)
- Median: O(1)
- Storage: O(N)

This is excellent for continuous data, but it does not solve the strict low-memory requirement because both heaps grow with the number of elements.

### **Option 2: Repeated scans with O(1) extra space**

If values are integers within a known bounded range, you can count how many values are less than or equal to a candidate value by traversing the linked list.

Use binary search over the value range to find the required median rank.

For a value range of size R:

- Time: O(N log R)
- Auxiliary space: O(1)
- Exact result for bounded integer values.

For arbitrary values without a known range, this technique needs a different selection strategy and may be substantially slower.

# **11. Final interview comparison**

| Problem                 | Recommended approach | Time         | Extra space   |
| ----------------------- | -------------------- | ------------ | ------------- |
| 1. Without fast pointer | Count then traverse  | O(N)         | O(1)          |
| 2. Doubly linked        | Head/tail traversal  | O(N)         | O(1)          |
| 3. Circular linked      | Count until head     | O(N)         | O(1)          |
| 4. Unknown length       | Slow/fast pointers   | O(N)         | O(1)          |
| 5. Two sorted lists     | Merge traversal      | O(M+N)       | O(1)          |
| 6. Preserve original    | Read-only slow/fast  | O(N)         | O(1)          |
| 7. Kth smallest         | Traverse K nodes     | O(K)         | O(1)          |
| 8. Dynamic insertion    | Sorted linked list   | O(N) insert  | O(1) per node |
| 9. Unsorted list        | Quickselect          | Average O(N) | O(N)          |
| 10. Large sorted list   | Slow/fast pointers   | O(N)         | O(1)          |

## **12. Senior-level follow-up questions**

1. How would you calculate the median if values are floating-point numbers?
2. How would you handle duplicate values in Quickselect?
3. How would you implement a max heap and min heap from scratch in JavaScript?
4. How would you support both insertion and deletion while maintaining the median?
5. How would you find the median of a continuously arriving data stream?
6. How would you handle a linked list containing billions of nodes stored on disk?
7. How would you calculate an approximate median with a fixed memory budget?
8. How would you handle concurrent insertions while retrieving the median?

**Most important distinction for interviews:** A sorted linked list can provide its median in O(N) time and O(1) extra space. An unsorted linked list requires a selection strategy; simply finding its middle node does not give its statistical median.

# **Advanced Median Problems – 8 Senior-Level Interview Variations**

These questions move beyond basic linked-list traversal into selection algorithms, heaps, streaming systems, memory optimization, and concurrency.

A useful distinction:

- **Exact median:** The mathematically correct middle value or average of the two middle values.
- **Approximate median:** An estimate with a known or measured error bound.
- **Static median:** Calculated from a fixed dataset.
- **Dynamic median:** Maintained while values are inserted or deleted.

## **1. How would you calculate the median if values are floating-point numbers?**

**Problem:** Find the median when values contain decimal numbers.

**Input**

```javascript
const values = [10.5, 20.2, 30.7, 40.1];
```

**Output**

```plaintext
25.45
```

### **Implementation**

For a linked list, first collect values and sort them if the list is not already sorted.

```javascript
function findFloatingMedian(head) {
  const values = [];

  for (let current = head; current; current = current.next) {
    if (!Number.isFinite(current.val)) {
      throw new TypeError("Values must be finite numbers");
    }

    values.push(current.val);
  }

  if (values.length === 0) return null;

  values.sort((a, b) => a - b);

  const middle = Math.floor(values.length / 2);

  if (values.length % 2 === 1) {
    return values[middle];
  }

  const a = values[middle - 1];
  const b = values[middle];

  // Avoid overflowing a + b for large finite values.
  return a / 2 + b / 2;
}
```

### **Important floating-point considerations**

**1. Avoid integer division assumptions.**

JavaScript `Number` already supports fractional results:

```javascript
console.log((10.5 + 20.2) / 2);
// 15.35
```

**2. Avoid unnecessary precision rounding.**

Do not round the median inside the algorithm unless the problem explicitly requires it.

```javascript
const median = 25.456789;

console.log(median);
console.log(median.toFixed(2)); // Presentation only: "25.46"
```

**3. Handle NaN and Infinity.**

Decide on a policy:

```javascript
Number.isFinite(value);
```

This rejects:

- `NaN`
- `Infinity`
- `-Infinity`

**4. Floating-point equality is not always exact.**

For testing, use a tolerance:

```javascript
function approximatelyEqual(a, b, epsilon = 1e-10) {
  return Math.abs(a - b) < epsilon;
}
```

**Complexity**

- Sorting approach: O(N log N) time, O(N) space.
- Already sorted linked list with middle pointers: O(N) time, O(1) space.

## **2. How would you handle duplicate values in Quickselect?**

**Problem:** Find the Kth smallest element when many values are equal.

**Input**

```javascript
const arr = [5, 2, 5, 1, 5, 3, 2];
const k = 3; // Zero-based index
```

Sorted:

```plaintext
[1, 2, 2, 3, 5, 5, 5]
```

**Output**

```plaintext
2
```

### **Problem with ordinary Quickselect**

A two-way partition can perform poorly when many elements equal the pivot.

For example:

```plaintext
[5, 5, 5, 5, 5, 5]
```

If every equal value is repeatedly placed on one side, partitions can become very unbalanced.

### **Solution: Three-way partitioning**

Divide the array into three regions:

```plaintext
[ values < pivot | values === pivot | values > pivot ]
```

Only continue searching in the region containing K.

### **Implementation**

```javascript
function quickSelect3Way(arr, k) {
  if (!Number.isInteger(k) || k < 0 || k >= arr.length) {
    throw new RangeError("Invalid K");
  }

  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[Math.floor((left + right) / 2)];

    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (k < lt) {
      right = lt - 1;
    } else if (k > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }

  return undefined;
}
```

### **Dry run**

```plaintext
Input:
[5, 2, 5, 1, 5, 3, 2]

Pivot = 1 (illustrative first partition)

Less:
[]

Equal:
[1]

Greater:
[5, 2, 5, 5, 3, 2]
```

The algorithm continues only in the region containing the requested index.

For an all-equal array, the entire array falls into the equal region and the answer is returned immediately.

**Complexity**

| Case            | Complexity |
| --------------- | ---------- |
| Average         | O(N)       |
| Worst case      | O(N²)      |
| Auxiliary space | O(1)       |

The algorithm mutates the input array. Make a copy first if the original data must be preserved.

**Senior interview point:** Three-way partitioning is particularly effective for datasets with many duplicate values.

## **3. How would you implement a max heap and min heap from scratch in JavaScript?**

A heap is a complete binary tree commonly represented using an array.

### **Heap index formulas**

For an element at index `i`:

\\[ parent(i)=\lfloor(i-1)/2\rfloor \\]

\\[ left(i)=2i+1 \\]

\\[ right(i)=2i+2 \\]

**Example: Min heap**

10

20

30

40

50

Every parent is less than or equal to its children.

### **Generic heap implementation**

We can implement both min and max heaps using a comparator.

```javascript
class Heap {
  constructor(compare) {
    this.data = [];
    this.compare = compare;
  }

  get size() {
    return this.data.length;
  }

  peek() {
    return this.data[0] ?? null;
  }

  push(value) {
    this.data.push(value);
    this.heapifyUp(this.size - 1);
  }

  pop() {
    if (this.size === 0) return null;

    const root = this.data[0];
    const last = this.data.pop();

    if (this.size > 0) {
      this.data[0] = last;
      this.heapifyDown(0);
    }

    return root;
  }

  heapifyUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (!this.compare(this.data[index], this.data[parent])) {
        break;
      }

      [this.data[index], this.data[parent]] = [
        this.data[parent],
        this.data[index],
      ];

      index = parent;
    }
  }

  heapifyDown(index) {
    const n = this.size;

    while (true) {
      let best = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < n && this.compare(this.data[left], this.data[best])) {
        best = left;
      }

      if (right < n && this.compare(this.data[right], this.data[best])) {
        best = right;
      }

      if (best === index) break;

      [this.data[index], this.data[best]] = [this.data[best], this.data[index]];

      index = best;
    }
  }
}
```

### **Create a min heap**

```javascript
const minHeap = new Heap((a, b) => a < b);

[30, 10, 50, 20, 40].forEach((value) => {
  minHeap.push(value);
});

console.log(minHeap.peek()); // 10

console.log(minHeap.pop()); // 10
console.log(minHeap.pop()); // 20
```

### **Create a max heap**

```javascript
const maxHeap = new Heap((a, b) => a > b);

[30, 10, 50, 20, 40].forEach((value) => {
  maxHeap.push(value);
});

console.log(maxHeap.peek()); // 50

console.log(maxHeap.pop()); // 50
console.log(maxHeap.pop()); // 40
```

**Complexity**

| Operation             | Complexity                   |
| --------------------- | ---------------------------- |
| Peek                  | O(1)                         |
| Insert                | O(log N)                     |
| Remove root           | O(log N)                     |
| Build heap from array | O(N) using bottom-up heapify |
| Storage               | O(N)                         |

## **4. How would you support both insertion and deletion while maintaining the median?**

**Problem:** Maintain a collection where values can be inserted and deleted, and retrieve the median efficiently.

A good solution is two heaps with lazy deletion.

- Max heap: smaller half.
- Min heap: larger half.
- A frequency map: validates values and handles duplicates.
- Two delayed-deletion maps: mark values that should be removed when they reach a heap's root.

### **Implementation**

This uses the `Heap` class from question 3.

```javascript
class MedianMultiset {
  constructor() {
    // Lower half: max heap.
    this.lower = new Heap((a, b) => a > b);

    // Upper half: min heap.
    this.upper = new Heap((a, b) => a < b);

    this.delayedLower = new Map();
    this.delayedUpper = new Map();

    // Logical sizes exclude lazily deleted entries.
    this.lowerSize = 0;
    this.upperSize = 0;

    this.frequency = new Map();
  }

  increment(map, value) {
    map.set(value, (map.get(value) || 0) + 1);
  }

  prune(heap, delayed) {
    while (heap.size > 0) {
      const value = heap.peek();
      const count = delayed.get(value) || 0;

      if (count === 0) break;

      heap.pop();

      if (count === 1) {
        delayed.delete(value);
      } else {
        delayed.set(value, count - 1);
      }
    }
  }

  rebalance() {
    this.prune(this.lower, this.delayedLower);
    this.prune(this.upper, this.delayedUpper);

    if (this.lowerSize > this.upperSize + 1) {
      const value = this.lower.pop();

      this.lowerSize--;
      this.upper.push(value);
      this.upperSize++;
    } else if (this.lowerSize < this.upperSize) {
      const value = this.upper.pop();

      this.upperSize--;
      this.lower.push(value);
      this.lowerSize++;
    }

    this.prune(this.lower, this.delayedLower);
    this.prune(this.upper, this.delayedUpper);
  }

  insert(value) {
    if (!Number.isFinite(value)) {
      throw new TypeError("Value must be finite");
    }

    this.prune(this.lower, this.delayedLower);

    if (this.lowerSize === 0 || value <= this.lower.peek()) {
      this.lower.push(value);
      this.lowerSize++;
    } else {
      this.upper.push(value);
      this.upperSize++;
    }

    this.increment(this.frequency, value);
    this.rebalance();
  }

  remove(value) {
    const count = this.frequency.get(value) || 0;

    if (count === 0) return false;

    if (count === 1) {
      this.frequency.delete(value);
    } else {
      this.frequency.set(value, count - 1);
    }

    this.prune(this.lower, this.delayedLower);

    if (this.lowerSize > 0 && value <= this.lower.peek()) {
      this.increment(this.delayedLower, value);
      this.lowerSize--;

      if (value === this.lower.peek()) {
        this.prune(this.lower, this.delayedLower);
      }
    } else {
      this.increment(this.delayedUpper, value);
      this.upperSize--;

      if (value === this.upper.peek()) {
        this.prune(this.upper, this.delayedUpper);
      }
    }

    this.rebalance();

    return true;
  }

  getMedian() {
    const total = this.lowerSize + this.upperSize;

    if (total === 0) return null;

    this.prune(this.lower, this.delayedLower);
    this.prune(this.upper, this.delayedUpper);

    if (total % 2 === 1) {
      return this.lower.peek();
    }

    return this.lower.peek() / 2 + this.upper.peek() / 2;
  }
}
```

### **Example**

```javascript
const median = new MedianMultiset();

median.insert(10);
median.insert(20);
median.insert(30);

console.log(median.getMedian());
// 20

median.insert(40);

console.log(median.getMedian());
// 25

median.remove(10);

console.log(median.getMedian());
// 30

median.remove(30);

console.log(median.getMedian());
// 30
```

### **How the heaps are balanced**

For six values:

```plaintext
Values:
10, 20, 30, 40, 50, 60

Lower max heap:
10, 20, 30

Upper min heap:
40, 50, 60

Median:
(30 + 40) / 2 = 35
```

The invariant is:

\\[ |lowerSize-upperSize|\leq 1 \\]

And:

\\[ \max(lower)\leq\min(upper) \\]

**Complexity**

| Operation | Complexity         |
| --------- | ------------------ |
| Insert    | O(log N)           |
| Delete    | O(log N) amortized |
| Median    | O(1) amortized     |
| Space     | O(N)               |

**Important production consideration:** Lazy deletion can leave stale entries inside the heaps. Although operations are amortized O(log N), physical heap storage can grow beyond the number of live elements. A production implementation can periodically rebuild the heaps when stale entries become excessive.

## **5. How would you find the median of a continuously arriving data stream?**

**Problem:** Numbers arrive continuously, and we need the median after every insertion.

Example stream:

```plaintext
10 → 20 → 30 → 40 → 50
```

Expected medians:

| Incoming value | Current median |
| -------------- | -------------- |
| 10             | 10             |
| 20             | 15             |
| 30             | 20             |
| 40             | 25             |
| 50             | 30             |

### **Approach: Two heaps**

Use the same two-heap design:

```plaintext
Max heap → Lower half
Min heap → Upper half
```

The `MedianMultiset` class from question 4 already contains the insertion and median logic.

For an insertion-only stream, we can use a smaller implementation:

```javascript
class MedianStream {
  constructor() {
    this.lower = new Heap((a, b) => a > b);
    this.upper = new Heap((a, b) => a < b);
  }

  add(value) {
    if (!Number.isFinite(value)) {
      throw new TypeError("Value must be finite");
    }

    if (this.lower.size === 0 || value <= this.lower.peek()) {
      this.lower.push(value);
    } else {
      this.upper.push(value);
    }

    // Rebalance.
    if (this.lower.size > this.upper.size + 1) {
      this.upper.push(this.lower.pop());
    } else if (this.upper.size > this.lower.size) {
      this.lower.push(this.upper.pop());
    }

    return this.getMedian();
  }

  getMedian() {
    if (this.lower.size === 0) return null;

    if (this.lower.size > this.upper.size) {
      return this.lower.peek();
    }

    return this.lower.peek() / 2 + this.upper.peek() / 2;
  }
}
```

### **Example**

```javascript
const stream = new MedianStream();

const input = [10, 20, 30, 40, 50];

for (const value of input) {
  console.log(value, "=>", stream.add(value));
}
```

Output:

```plaintext
10 => 10
20 => 15
30 => 20
40 => 25
50 => 30
```

**Complexity**

- Each insertion: O(log N).
- Each median query: O(1).
- Memory: O(N).

**Senior interview follow-up:** What if the stream has billions of values and you cannot store every value?

Then consider an approximate quantile algorithm such as KLL or t-digest, discussed in question 7.

## **6. How would you handle a linked list containing billions of nodes stored on disk?**

**Problem:** A linked list contains billions of nodes. Nodes are stored on disk, and loading the entire list into RAM is impossible.

The first question is:

**Is the list already sorted?**

### **Case A: Sorted data stored on disk**

If nodes are stored in a file and each record has a fixed size, you can calculate the middle record's file offset.

For N records:

\\[ middle=\lfloor N/2\rfloor \\]

For fixed record size S and header size H:

\\[ offset=H+middle\times S \\]

For even N, read both middle records.

Example:

```javascript
function getMedianOffsets(count, headerSize, recordSize) {
  if (count === 0) return [];

  const middle = Math.floor(count / 2);

  if (count % 2 === 1) {
    return [headerSize + middle * recordSize];
  }

  return [
    headerSize + (middle - 1) * recordSize,
    headerSize + middle * recordSize,
  ];
}
```

This assumes:

- Records have fixed size.
- Their values are stored in sorted order.
- The record count is known.
- File layout and offsets are stable.

For variable-length records, use an index, offset table, or block-level metadata instead.

### **Case B: Unsorted data stored on disk**

You cannot simply access the middle physical record.

Use **external sorting**:

```plaintext
Disk data
    |
    v
Read manageable chunks
    |
    v
Sort each chunk in RAM
    |
    v
Write sorted temporary files
    |
    v
K-way merge sorted files
    |
    v
Read middle value(s)
```

## **External sorting architecture**

Original disk dataset

Chunk 1

Sorted

Chunk 2

Sorted

Chunk 3

Sorted

K-way merge

Read the middle record(s)

If there are N values and K sorted chunks:

- Sorting chunks: approximately O(N log B), where B is the chunk size.
- Merging: O(N log K).
- RAM: O(B + K), depending on buffers and merge implementation.

### **Case C: Repeated disk scans**

If values are integers in a bounded range, you may avoid sorting entirely:

1. Count the total records.
2. Binary-search the value range.
3. For each candidate, scan the file and count values less than or equal to it.
4. Narrow the range until the required rank is identified.

This trades disk I/O for low RAM usage.

**Senior interview takeaway:** When data exceeds RAM, optimize for sequential disk I/O, block sizes, indexes, and the number of full scans—not just CPU complexity.

## **7. How would you calculate an approximate median with a fixed memory budget?**

**Problem:** You receive millions or billions of values, but cannot store all values.

Instead of calculating the exact median, maintain a compact summary of the data.

Two popular algorithms are:

- **KLL sketch:** A compact quantile sketch with strong theoretical error guarantees.
- **t-digest:** A quantile estimation structure particularly useful for tail percentiles and practical streaming analytics.

### **Approach A: KLL sketch**

KLL maintains multiple levels of compacted values.

Conceptually:

```plaintext
Level 0: [10, 20, 30, 40, 50, 60]
                  |
              Compact
                  |
Level 1:       [20, 40, 60]
                  |
              Compact
                  |
Level 2:         [40]
```

When a level becomes too full:

1. Sort its values.
2. Select alternating values.
3. Promote selected values to the next level.
4. Discard the remaining values from that level.

Each retained value represents a certain weight or number of original observations.

The sketch estimates the median from the weighted retained values.

**Advantages:**

- Fixed or configurable memory budget.
- Supports streaming input.
- Provides probabilistic rank-error guarantees.
- Suitable for large-scale analytics.

### **Approach B: t-digest**

t-digest groups observations into weighted clusters called centroids.

Example:

```plaintext
Original:
10, 11, 12, 13, 14, 15, 16, 17, 18, 19

Centroids:
(12, weight 3)
(17, weight 5)
(19, weight 2)
```

A centroid stores:

- Representative mean.
- Number of represented observations.

The algorithm maintains a compact summary and estimates quantiles from it.

### **JavaScript example using a library**

For a practical application, use a tested implementation instead of writing a production sketch from scratch.

For example, with a t-digest package:

```javascript
// Example API; exact package methods depend on
// the installed t-digest implementation.

const { TDigest } = require("tdigest");

const digest = new TDigest();

const values = [10, 20, 30, 40, 50, 60];

for (const value of values) {
  digest.push(value);
}

console.log(digest.percentile(0.5));
```

The 0.5 quantile represents the median.

Check the installed package's API and version before using this example directly.

### **Comparison**

| Feature           | KLL                                | t-digest                                    |
| ----------------- | ---------------------------------- | ------------------------------------------- |
| Memory            | Configurable                       | Configurable                                |
| Streaming         | Yes                                | Yes                                         |
| Median estimation | Yes                                | Yes                                         |
| Error guarantees  | Strong theoretical rank guarantees | Implementation-dependent practical accuracy |
| Tail percentiles  | Good                               | Particularly useful                         |
| Exact median      | No                                 | No                                          |

**Important:** An approximate median should ideally come with a rank-error or accuracy guarantee. A small numerical error is not always the same as a small rank error, especially when the data distribution is unusual.

## **8. How would you handle concurrent insertions while retrieving the median?**

**Problem:** Multiple clients or workers insert values while other clients request the median.

For example:

```plaintext
Worker A → Insert 10
Worker B → Insert 20
Worker C → Insert 30
Client D → Get median
```

The challenge is ensuring that the median reflects a consistent state.

### **Problem: Race condition**

Imagine this sequence:

```plaintext
Initial values:
10, 20

Worker A begins inserting 30.

Client B requests median.

Worker A updates lower heap.

Client B reads lower heap before upper heap is updated.

Worker A updates upper heap.
```

The reader may observe an inconsistent intermediate state.

### **Solution 1: Mutex / Lock**

Protect both heaps and their size counters using the same lock.

Conceptually:

```javascript
async function insert(value) {
  await mutex.runExclusive(async () => {
    // Insert into appropriate heap.
    // Rebalance both heaps.
    // Update size counters.
  });
}

async function getMedian() {
  return mutex.runExclusive(async () => {
    // Read both heap roots.
    // Calculate median.
  });
}
```

The important rule is that heap updates and rebalancing happen within one critical section.

A lock must be shared by every worker accessing the same data. A normal JavaScript object or promise-based mutex does not automatically coordinate separate processes or machines.

### **Solution 2: Single-writer architecture**

Instead of allowing all workers to modify the heaps directly, route every update through one median service.

## **Single-writer median architecture**

Worker A

Worker B

Worker C

**Message queue**

Ordered insertion and deletion events

**Median service**

Single writer, two heaps

**Median snapshot**

Consistent read result with version

Advantages:

- No concurrent heap mutations.
- Updates can be processed in a defined order.
- Easier recovery and debugging.
- Centralized consistency management.

### **Solution 3: Snapshot-based reads**

Maintain a version number:

```javascript
{
    version: 105,
    count: 1000,
    median: 52.5
}
```

When a complete update finishes:

1. Update both heaps.
2. Rebalance.
3. Calculate the median.
4. Publish the new snapshot with an incremented version.

Readers access the last completed snapshot rather than partially updated heaps.

This is useful when slightly stale results are acceptable.

### **Important concurrency concepts**

| Concept         | Purpose                             |
| --------------- | ----------------------------------- |
| Mutex           | Prevent simultaneous modifications  |
| Single writer   | Serialize updates                   |
| Atomic snapshot | Avoid partially updated reads       |
| Version number  | Identify the state being read       |
| Idempotency key | Prevent duplicate insertion events  |
| Event ordering  | Preserve deterministic update order |
| Recovery log    | Rebuild state after failure         |

**Senior interview takeaway:** Decide whether the system requires a strongly consistent median or whether a slightly stale snapshot is acceptable. That decision determines the concurrency architecture.

# **Final comparison: All 8 variations**

| #   | Problem                         | Recommended approach              | Complexity                |
| --- | ------------------------------- | --------------------------------- | ------------------------- |
| 1   | Floating-point median           | Sort or middle pointers           | O(N log N) / O(N)         |
| 2   | Duplicate values in Quickselect | Three-way partition               | Average O(N)              |
| 3   | Implement heaps                 | Array-based binary heap           | Insert O(log N)           |
| 4   | Insert and delete               | Two heaps + lazy deletion         | O(log N) amortized        |
| 5   | Continuous stream               | Two heaps                         | Insert O(log N)           |
| 6   | Billions of disk records        | External sort / indexed selection | Depends on disk I/O       |
| 7   | Approximate median              | KLL / t-digest                    | Streaming, bounded memory |
| 8   | Concurrent operations           | Lock / single writer / snapshots  | Architecture-dependent    |

## **What to master for senior interviews**

I would prioritize these five concepts:

1. **Three-way Quickselect:** Duplicate handling and partition invariants.
2. **Two heaps:** Understand why the median is always at the heap roots.
3. **Lazy deletion:** Essential for supporting both insertions and deletions.
4. **External sorting:** Understand how to process data larger than available RAM.
5. **Concurrency:** Understand atomic updates, snapshots, ordering, and consistency.

The most common implementation exercise is building a `MedianFinder` with two heaps, followed by extending it to support deletion and duplicate values.
